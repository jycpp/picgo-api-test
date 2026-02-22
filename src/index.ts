// 引入PicGo核心
import PicGo from 'picgo';

// 初始化PicGo实例
const picgo = new PicGo();

// 示例1：测试「上传本地图片」
async function uploadLocalImage() {
  try {
    // 配置要上传的图片路径（替换为你的本地图片路径）
    const imagePath = '/Users/xxx/Desktop/test.png'; 
    // 设置PicGo输入（要上传的文件）
    picgo.input = [imagePath];
    // 执行上传
    await picgo.upload();
    // 输出上传结果
    console.log('上传成功：', picgo.output);
  } catch (error) {
    console.error('上传失败：', error);
  }
}

// 示例2：测试「设置代理」（可选）
async function setProxyAndUpload() {
  // 设置代理（如需要）
  picgo.setConfig({
    'picBed.proxy': 'http://127.0.0.1:7890' // 替换为你的代理地址
  });
  // 执行上传
  await uploadLocalImage();
}

// 示例3：测试「剪贴板上传」（需安装系统依赖，如xclip/wl-clipboard(Linux)、PowerShell(Windows)）
async function uploadClipboardImage() {
  try {
    // 从剪贴板获取图片
    const clipboardImage = await picgo.cmd.helper.getClipboardImage(picgo);
    // 设置输入为剪贴板图片路径
    picgo.input = [clipboardImage.imgPath];
    // 执行上传
    await picgo.upload();
    console.log('剪贴板图片上传成功：', picgo.output);
  } catch (error) {
    console.error('剪贴板上传失败：', error);
  }
}

// 执行测试（按需选择调用）
uploadLocalImage();
// setProxyAndUpload();
// uploadClipboardImage();


