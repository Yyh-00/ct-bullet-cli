// eslint-disable-next-line no-undef
module.exports = {
  appUrl: '/static/ct108-admin-site/{{apiPrev}}/',
  envConfig: {
    development: {
      domainUrl: '',
      indexPath: ''
    },
    stable: {
      domainUrl: '//staticadm.tcy365.org:1505',
      indexPath: '1505-stable'
    },
    dev: {
      domainUrl: '//staticadm.tcy365.org:1506',
      indexPath: '1506-develop'
    },
    ctest: {
      domainUrl: '//staticadm.tcy365.org:1507',
      indexPath: '1507-test'
    },
    pre: {
      domainUrl: '//staticadm.tcy365.com:2505',
      indexPath: '2505-pre'
    },
    production: {
      domainUrl: '//staticadm.tcy365.com',
      indexPath: '80-static'
    }
  },
  devServer: {
    host: 'a.admin.ct108.org',
    disableHostCheck: true,
    port: 1505, // 端口号
    open: '#/home',
    // 配置多个代理
    proxy: {
      '/api/{{apiPrev}}': {
        target: 'http://yapi.tcy365.org:3000/mock/1853/', // 本地模拟数据服务器
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/{{apiPrev}}/, '/api')
        //logLevel: 'debug', //是否输出请求log
      }
    }
  }
};
