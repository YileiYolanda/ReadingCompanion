# Reading Companion

React + Vite 阅读记录网站。界面使用英文，代码中的中文注释说明关键逻辑。

## 启动

在 `frontend` 目录运行

```sh
npm install
npm run dev
```

打开终端显示的本地地址。检查代码和构建分别使用

```sh
npm run lint
npm run build
```

## 使用

- **My Library** 支持 Add Book 添加书籍，填写书名、作者、总页数和状态。
- 在书籍详情页通过 Save Status 修改状态。Reading 状态的书会显示在 Home。
- 在 Home 或详情页点击 Log Reading，填写页码，可选填感想和摘录。
- Home 显示所有正在读的书和整个书架最新的非空感想。
- My Library 的 Export Backup 下载 JSON。Import Backup 选择文件后，点击 Replace and Restore 会替换当前书架和阅读记录。建议先导出当前备份。

## 数据与维护

书籍和阅读记录保存在当前浏览器的 localStorage。不同浏览器、设备和网站地址之间不会自动同步。清除网站数据会丢失本地记录，请定期导出备份。

- `src/utils/bookStorage.js` 管理书籍数据和状态。
- `src/utils/readingStorage.js` 管理阅读记录。
- `src/utils/bookUtils.js` 计算进度和查找最新记录。
- `src/utils/exportBackup.js` 和 `importBackup.js` 负责备份导出、校验和恢复。
- `src/components/LogReadingDialog` 是首页与详情页共用的阅读记录弹窗。

当前版本使用书名占位处理没有封面的书籍。自动匹配封面、账号同步、阅读时长统计和 AI 总结仍属于后续功能。
