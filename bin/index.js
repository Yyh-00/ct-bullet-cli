#!/usr/bin/env node

const yargs = require('yargs');
const path = require('node:path');
const fs = require('node:fs').promises;
const { inquirerPrompt } = require('./inquirer');
const { copyDir, checkMkdirExists, copyTemplate } = require('./copy');
const { install } = require('./manage');
const { exec } = require('node:child_process');

const gitMap = {
  back: 'http://192.168.101.244/publicDev/fd-ct-bullet-template.git',
  front: 'http://192.168.101.244/publicDev/fd_o_pclib2011.git',
  pc: 'http://192.168.101.244/publicDev/fd_o_sea_mobile.git',
  'ocean-h5': 'http://192.168.101.244/publicDev/fd_o_sea_mobile.git',
  'ocean-pc': 'http://192.168.101.244/publicDev/fd_o_sea_pc.git',
  sdk: 'http://192.168.101.244/publicDev/fdsdkpage2011.git'
};
function updateTemplate(type) {
  return new Promise((resolve, reject) => {
    exec(
      `git clone ${gitMap[type]}`,
      {
        cwd: path.join(__dirname, '..', 'template')
      },
      (error, stdout, stderr) => {
        if (error) {
          reject(`${type}模板仓库拉取失败：${stderr}`);
          return;
        }
        resolve();
      }
    );
  });
}

yargs.command(
  ['init', 'i'],
  '新建模板',
  function (yargs) {
    return yargs.option('name', {
      alias: 'n',
      demand: false,
      describe: '模板名称',
      type: 'string'
    });
  },
  function (argv) {
    inquirerPrompt(argv).then(async (answers) => {
      const { isfolder, type, name, apiPrev } = answers;
      const isMkdirExists = checkMkdirExists(path.resolve(process.cwd(), `${name}`));
      const foldName = gitMap[type].split('/').at(-1).split('.')[0]; // 模板文件夹名称

      if (isfolder && isMkdirExists) {
        console.log(`${name}文件夹已经存在`);
        return;
      }

      await updateTemplate(type); // 远程拉取对应模板最新代码
      copyDir(
        path.join(__dirname, '..', 'template', foldName, 'template'),
        path.resolve(process.cwd(), `${isfolder ? name : ''}`)
      );

      if (type === 'back') {
        copyTemplate(
          path.join(__dirname, '..', 'tpl', 'back', 'config.tpl'),
          path.resolve(process.cwd(), `${isfolder ? name + '/' : ''}build-user/config.js`),
          {
            apiPrev
          }
        );
        copyTemplate(
          path.join(__dirname, '..', 'tpl', 'back', 'interface.tpl'),
          path.resolve(process.cwd(), `${isfolder ? name + '/' : ''}src/api/interface.ts`),
          {
            apiPrev
          }
        );
      }

      await install(answers);

      try {
        await fs.rm(path.join(__dirname, '..', 'template', foldName), {
          recursive: true,
          force: true
        });
      } catch {
        console.error('删除文件夹失败:', error);
      }
    });
  }
).argv;
