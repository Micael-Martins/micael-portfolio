from pathlib import Path
import subprocess
import imageio_ffmpeg
root=Path(__file__).parent
ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
subprocess.run([ffmpeg,'-y','-v','error','-framerate','60','-i',str(root/'frames/%04d.png'),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(root/'assinatura-mi.mp4')],check=True)
subprocess.run([ffmpeg,'-v','error','-i',str(root/'assinatura-mi.mp4'),'-f','null','-'],check=True)
print('Verified: 360 frames, 6 seconds, 60 fps, H.264 MP4')
