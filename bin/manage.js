const path = require('node:path');
const { exec } = require('node:child_process');
const ora = require('ora');

function getNodeVersion() {
  return new Promise((resolve, reject) => {
    exec('node -v', (error, stdout, stderr) => {
      if (error) {
        reject(stderr);
        return;
      }
      resolve(stdout.trim());
    });
  });
}

function install(options) {
  const { name, isfolder } = options;
  const command = `npm install`;

  return new Promise(async (resolve, reject) => {
    const spinner = ora();
    const nodeVersion = await getNodeVersion();

    if (nodeVersion < 'v20.11.0') {
      spinner.fail(`当前 Node 版本为 ${nodeVersion}，请切换到 v20.11.0 或以上版本`);
      return;
    }

    spinner.start(`正在安装依赖，请稍等`);
    exec(
      command,
      {
        cwd: isfolder ? path.resolve(process.cwd(), `${name}`) : path.resolve(process.cwd())
      },
      function (error, stdout, stderr) {
        if (error) {
          reject();
          spinner.fail(`依赖安装失败：${stderr}`);
          return;
        }
        spinner.succeed(`依赖安装成功`);
        resolve();
      }
    );
  });
}

exports.install = install;
