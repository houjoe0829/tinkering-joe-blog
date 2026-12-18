import os
import subprocess
from pathlib import Path

LOSSLESS_THRESHOLD_BYTES = 150 * 1024  # 超过 150 KB 的无损图自动回退有损 WebP

def compress_images(input_dir, output_dir, quality=82, convert_to_webp=False):
    """
    压缩指定目录下的所有图片
    
    参数:
        input_dir: 输入目录路径
        output_dir: 输出目录路径
        quality: 压缩质量 (1-100)
        convert_to_webp: 是否转换为 WebP 格式
    """
    # 创建输出目录
    os.makedirs(output_dir, exist_ok=True)
    
    # 支持的图片格式
    image_extensions = ('.jpg', '.jpeg', '.png', '.gif', '.webp')
    
    # 不转换为 WebP 的特殊文件
    protected_files = ('favicon', 'apple-touch-icon', 'android-chrome')
    
    # 排除的目录（这些目录下的图片不会被处理）
    excluded_dirs = ['sky-eye']  # 天空之眼目录下的图片会单独处理
    
    # 遍历输入目录
    for root, _, files in os.walk(input_dir):
        for file in files:
            if file.lower().endswith(image_extensions):
                # 构建输入输出路径
                input_path = os.path.join(root, file)
                relative_path = os.path.relpath(input_path, input_dir)
                
                # 检查是否在排除目录中
                if any(excluded_dir in relative_path for excluded_dir in excluded_dirs):
                    print(f'跳过天空之眼图片: {relative_path}')
                    continue
                
                # 判断是否需要转换为 WebP
                should_convert = convert_to_webp and not any(pf in file.lower() for pf in protected_files)
                
                # 确定输出文件扩展名
                if should_convert:
                    output_path = os.path.join(output_dir, os.path.splitext(relative_path)[0] + '.webp')
                else:
                    output_path = os.path.join(output_dir, relative_path)
                
                # 确保输出目录存在
                os.makedirs(os.path.dirname(output_path), exist_ok=True)
                
                # 使用 ImageMagick 压缩图片
                base_cmd = [
                    'magick',
                    input_path,
                    '-auto-orient',  # 自动处理方向
                    '-strip',  # 移除元数据
                    '-resize', '1600x1600>',  # 限制最大尺寸，保持比例
                    '-sampling-factor', '4:2:0',  # 优化采样
                    '-interlace', 'Plane',  # 渐进式加载
                    '-colorspace', 'sRGB',  # 使用 sRGB 色彩空间
                ]

                is_png = file.lower().endswith('.png')
                try:
                    if is_png and should_convert:
                        # PNG 转 WebP 时先尝试无损，仅当不超过 150 KB 时保留无损，否则转为有损 WebP
                        lossless_cmd = base_cmd + ['-define', 'webp:lossless=true', '-quality', '100', output_path]
                        subprocess.run(lossless_cmd, check=True)
                        if os.path.getsize(output_path) > LOSSLESS_THRESHOLD_BYTES:
                            lossy_cmd = base_cmd + ['-quality', str(quality), output_path]
                            subprocess.run(lossy_cmd, check=True)
                    else:
                        cmd = base_cmd + ['-quality', str(quality)]
                        if is_png:
                            cmd.extend(['-define', 'png:compression-level=9'])
                        cmd.append(output_path)
                        subprocess.run(cmd, check=True)
                    
                    # 获取压缩前后的文件大小
                    original_size = os.path.getsize(input_path)
                    compressed_size = os.path.getsize(output_path)
                    
                    # 如果压缩后的文件更大，且不是转换为 WebP 的情况，使用原始文件
                    if compressed_size >= original_size and not should_convert:
                        os.replace(input_path, output_path)
                        print(f'保持原始文件: {relative_path} (压缩无效)')
                        continue
                    
                    # 计算压缩比例
                    ratio = (1 - compressed_size / original_size) * 100
                    
                    print(f'已处理: {relative_path} -> {os.path.basename(output_path)}')
                    print(f'原始大小: {original_size/1024:.1f}KB')
                    print(f'处理后大小: {compressed_size/1024:.1f}KB')
                    print(f'压缩率: {ratio:.1f}%\n')
                    
                except subprocess.CalledProcessError as e:
                    print(f'处理失败: {relative_path}')
                    print(f'错误信息: {str(e)}\n')

if __name__ == '__main__':
    # 设置输入输出目录
    input_dir = 'static'  # 原始图片目录
    output_dir = 'static_compressed'  # 压缩后的图片目录
    
    # 执行压缩（PNG 无损不超过 150 KB 时保留无损，超过则自动转为有损 WebP）
    compress_images(input_dir, output_dir, quality=82, convert_to_webp=True)
    print('所有图片处理完成！') 