const copydir = require('copy-dir');
const fs = require('node:fs');
const path = require('node:path');
const Mustache = require('mustache');

// 复制文件夹
function copyDir(from, to, options) {
  try {
    copydir.sync(from, to, options);
  } catch (err) {
    console.error('文件夹复制失败:', err);
  }
}

// 复制文件
function copyFile(from, to) {
  const buffer = fs.readFileSync(from);

  fs.writeFileSync(to, buffer);
}

// 检查文件夹是否存在
function checkMkdirExists(path) {
  return fs.existsSync(path);
}

// 动态改写文件内容
function readTemplate(path, data = {}) {
  const str = fs.readFileSync(path, { encoding: 'utf8' });
  return Mustache.render(str, data);
}

// 拷贝模板文件
function copyTemplate(from, to, data = {}) {
  if (path.extname(from) !== '.tpl') {
    return copyFile(from, to);
  }
  fs.writeFileSync(to, readTemplate(from, data));
}

exports.copyDir = copyDir;
exports.copyFile = copyFile;
exports.checkMkdirExists = checkMkdirExists;
exports.copyTemplate = copyTemplate;
