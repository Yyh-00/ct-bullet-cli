const inquirer = require('inquirer');

function inquirerPrompt(argv) {
  const { name } = argv;

  return new Promise(async (resolve, reject) => {
    var answers = await inquirer
      .prompt([
        {
          type: 'confirm',
          name: 'isfolder',
          message: '是否创建新文件夹'
        }
      ])
      .catch((error) => {
        reject(error);
      });

    if (answers.isfolder) {
      var answers1 = await inquirer
        .prompt([
          {
            type: 'input',
            name: 'name',
            message: '文件夹名称',
            default: name,
            validate: function (val) {
              if (!val) {
                return '请输入文件夹名称';
              }
              return true;
            }
          }
        ])
        .catch((error) => {
          reject(error);
        });
    }

    var answers2 = await inquirer
      .prompt([
        {
          type: 'list',
          name: 'type',
          message: '模板类型',
          choices: ['后台', '移动', 'pc', '海外移动', '海外pc', 'sdk'],
          default: '后台',
          filter: function (value) {
            return {
              后台: 'back',
              前台: 'front',
              pc: 'pc',
              海外移动: 'ocean-h5',
              海外pc: 'ocean-pc',
              sdk: 'sdk'
            }[value];
          }
        }
      ])
      .catch((error) => {
        reject(error);
      });

    if (answers2.type === 'back') {
      var answers3 = await inquirer
        .prompt([
          {
            type: 'input',
            name: 'apiPrev',
            message: '接口前缀签名',
            default: 'test',
            validate: function (val) {
              if (!val) {
                return '请输入签名';
              }
              if (!/^[a-zA-Z]+$/.test(val)) {
                return '签名只能含有英文';
              }
              return true;
            }
          }
        ])
        .catch((error) => {
          reject(error);
        });
      resolve({
        ...answers,
        ...answers1,
        ...answers2,
        ...answers3
      });
    } else {
      resolve({
        ...answers,
        ...answers1,
        ...answers2
      });
    }
  });
}

exports.inquirerPrompt = inquirerPrompt;
