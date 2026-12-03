export const MESSAGE_REGISTRY = {
  "components.FilterEditor": {
    "hint": { "zh": "未设置条件时全部通过", "en": "Không đặt điều kiện: khớp tất cả" },
    "visual": { "zh": "可视化", "en": "Trực quan" },
    "invalid": { "zh": "规则无效，请检查结构、操作符、选项和正则；最多 8 层、100 个节点", "en": "Quy tắc không hợp lệ: hãy kiểm tra cấu trúc, toán tử, tùy chọn và biểu thức chính quy (regex). Tối đa 8 cấp và 100 nút." },
    "and": { "zh": "与：全部满足", "en": "VÀ (AND): khớp tất cả" },
    "or": { "zh": "或：任一满足", "en": "HOẶC (OR): khớp bất kỳ" },
    "not": { "zh": "非：取反", "en": "PHỦ ĐỊNH (NOT): đảo ngược" },
    "logic": { "zh": "规则类型", "en": "Loại quy tắc" },
    "condition": { "zh": "匹配条件", "en": "Điều kiện khớp" },
    "remove": { "zh": "移除", "en": "Xóa" },
    "field": { "zh": "字段", "en": "Trường dữ liệu" },
    "operator": { "zh": "操作符", "en": "Toán tử" },
    "value": { "zh": "匹配值", "en": "Giá trị khớp" },
  },
  "components.WebhookComponent": {
    "filter": { "zh": "过滤条件", "en": "Bộ lọc" },
    "filterHelp": { "zh": "可输入 header.List-ID 等字段。文本默认忽略大小写；正则使用 JavaScript 语法，flags 可选 i、m、s。", "en": "Tiêu đề tùy chỉnh: ví dụ header.List-ID. Văn bản mặc định không phân biệt hoa thường; regex dùng cú pháp JavaScript với các cờ tùy chọn i, m, s." },
    "filter_from": { "zh": "发件人", "en": "Người gửi" },
    "filter_to": { "zh": "实际收件邮箱", "en": "Địa chỉ nhận thực tế" },
    "filter_subject": { "zh": "主题", "en": "Tiêu đề" },
    "filter_text": { "zh": "纯文本正文", "en": "Nội dung văn bản thuần" },
    "filter_html": { "zh": "HTML 正文", "en": "Nội dung HTML" },
    "filter_equals": { "zh": "等于", "en": "Bằng" },
    "filter_contains": { "zh": "包含", "en": "Chứa" },
    "filter_startsWith": { "zh": "开头匹配", "en": "Bắt đầu bằng" },
    "filter_endsWith": { "zh": "结尾匹配", "en": "Kết thúc bằng" },
    "filter_regex": { "zh": "正则匹配", "en": "Biểu thức chính quy (Regex)" },
    "filter_caseSensitive": { "zh": "区分大小写", "en": "Phân biệt chữ hoa/thường" },
    "filter_flags": { "zh": "正则标志", "en": "Cờ Regex" },
    "filterSkipped": { "zh": "条件不匹配，未发送 Webhook", "en": "Điều kiện không khớp; chưa gửi Webhook" },
    "filterMatched": { "zh": "条件匹配（仅检查，未发送）", "en": "Điều kiện khớp (chỉ kiểm tra, chưa gửi)" },
    "checkFilter": { "zh": "仅检查规则", "en": "Chỉ kiểm tra" },
    "filterCheckTip": { "zh": "仅检查是否匹配，不发送 Webhook。“测试”按原配置真实发送，不检查过滤条件。", "en": "Chỉ kiểm tra mức độ khớp, không gửi Webhook. Nút Kiểm tra sẽ gửi thật theo cấu hình hiện tại mà không áp dụng bộ lọc." },
    "randomMail": { "en": "Email ngẫu nhiên", "zh": "随机邮件" },
    "specifiedMail": { "en": "Chỉ định ID", "zh": "指定 ID" },
    "mailId": { "en": "ID Email", "zh": "邮件 ID" },
    "invalidMailId": { "en": "Vui lòng nhập ID email là số nguyên dương hợp lệ", "zh": "请输入有效的正整数邮件 ID" },
    "cancel": { "en": "Hủy", "zh": "取消" },
    "enable": {
      "en": "Bật",
      "zh": "启用"
    },
    "fillInDemoTip": {
      "en": "Vui lòng thay đổi URL và các thiết lập khác theo cấu hình của bạn",
      "zh": "请修改URL和其他设置为您自己的配置"
    },
    "notEnabled": {
      "en": "Webhook chưa được bật cho tài khoản của bạn",
      "zh": "Webhook 未开启，请联系管理员开启"
    },
    "presets": {
      "en": "Mẫu có sẵn",
      "zh": "示例模板"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Thành công",
      "zh": "成功"
    },
    "test": {
      "en": "Kiểm tra",
      "zh": "测试"
    },
    "urlMissing": {
      "en": "URL không được để trống",
      "zh": "URL 不能为空"
    }
  },
  "components.MailBox": {
    "attachments": {
      "en": "Xem tệp đính kèm",
      "zh": "查看附件"
    },
    "autoRefresh": {
      "en": "Tự động làm mới",
      "zh": "自动刷新"
    },
    "backToList": {
      "en": "Quay lại danh sách",
      "zh": "返回列表"
    },
    "cancelMultiAction": {
      "en": "Hủy chọn nhiều",
      "zh": "取消多选"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteMailTip": {
      "en": "Bạn có chắc chắn muốn xóa thư này không?",
      "zh": "确定要删除邮件吗?"
    },
    "downloadMail": {
      "en": "Tải thư xuống",
      "zh": "下载邮件"
    },
    "emptyInbox": {
      "en": "Hộp thư đến trống",
      "zh": "收件箱为空"
    },
    "forwardMail": {
      "en": "Chuyển tiếp",
      "zh": "转发"
    },
    "keywordQueryTip": {
      "en": "Lọc trong trang hiện tại",
      "zh": "过滤当前页"
    },
    "multiAction": {
      "en": "Chọn nhiều",
      "zh": "多选"
    },
    "nextMail": {
      "en": "Thư sau",
      "zh": "下一封"
    },
    "pleaseSelectMail": {
      "en": "Vui lòng chọn thư để xem",
      "zh": "请选择邮件"
    },
    "prevMail": {
      "en": "Thư trước",
      "zh": "上一封"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "refresh": {
      "en": "Làm mới",
      "zh": "刷新"
    },
    "refreshAfter": {
      "en": "Làm mới sau {msg} giây",
      "zh": "{msg}秒后刷新"
    },
    "reply": {
      "en": "Trả lời",
      "zh": "回复"
    },
    "saveToS3": {
      "en": "Lưu vào S3",
      "zh": "保存到S3"
    },
    "selectAll": {
      "en": "Chọn tất cả trang này",
      "zh": "全选本页"
    },
    "showHtmlMail": {
      "en": "Hiển thị thư HTML",
      "zh": "显示HTML邮件"
    },
    "showTextMail": {
      "en": "Hiển thị văn bản thuần",
      "zh": "显示纯文本邮件"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "unselectAll": {
      "en": "Bỏ chọn tất cả",
      "zh": "取消全选"
    }
  },
  "components.AiExtractInfo": {
    "authCode": {
      "en": "Mã xác minh",
      "zh": "验证码"
    },
    "authLink": {
      "en": "Liên kết xác thực",
      "zh": "认证链接"
    },
    "copyFailed": {
      "en": "Sao chép thất bại",
      "zh": "复制失败"
    },
    "copySuccess": {
      "en": "Đã sao chép",
      "zh": "复制成功"
    },
    "open": {
      "en": "Mở",
      "zh": "打开"
    },
    "otherLink": {
      "en": "Liên kết khác",
      "zh": "其他链接"
    },
    "serviceLink": {
      "en": "Liên kết dịch vụ",
      "zh": "服务链接"
    },
    "subscriptionLink": {
      "en": "Liên kết đăng ký",
      "zh": "订阅链接"
    }
  },
  "components.MailProcessing": {
    summarize: { zh: '摘要', en: 'Tóm tắt' },
    translate: { zh: '翻译', en: 'Dịch' },
    summary: { zh: '邮件摘要', en: 'Tóm tắt email' },
    showOriginal: { zh: '查看原文', en: 'Xem bản gốc' },
    failed: { zh: '无法处理邮件，请重试。', en: 'Không thể xử lý email. Vui lòng thử lại.' },
  },
  "components.MailContentRenderer": {
    "from": {
      "en": "Từ",
      "zh": "发件人"
    },
    "to": {
      "en": "Đến",
      "zh": "收件人"
    },
    "mailDetails": {
      "en": "Chi tiết thư",
      "zh": "邮件详情"
    },
    "moreActions": {
      "en": "Thao tác khác",
      "zh": "更多操作"
    },
    "more": { "en": "Thêm", "zh": "更多" },
    "attachments": {
      "en": "Tệp đính kèm",
      "zh": "附件"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteMailTip": {
      "en": "Bạn có chắc chắn muốn xóa thư này không?",
      "zh": "确定要删除邮件吗?"
    },
    "downloadMail": {
      "en": "Tải thư xuống",
      "zh": "下载邮件"
    },
    "forward": {
      "en": "Chuyển tiếp",
      "zh": "转发"
    },
    "fullscreen": {
      "en": "Toàn màn hình",
      "zh": "全屏"
    },
    "markAsRead": {
      "en": "Đánh dấu đã đọc",
      "zh": "标为已读"
    },
    "markAsUnread": {
      "en": "Đánh dấu chưa đọc",
      "zh": "标为未读"
    },
    "loadRemoteImages": {
      "en": "Tải hình ảnh",
      "zh": "加载图片"
    },
    "remoteImagesBlocked": {
      "en": "Đã chặn {count} tài nguyên từ xa để bảo vệ quyền riêng tư",
      "zh": "已阻止 {count} 项外部资源以保护隐私"
    },
    "reply": {
      "en": "Trả lời",
      "zh": "回复"
    },
    "saveToS3": {
      "en": "Lưu vào S3",
      "zh": "保存到S3"
    },
    "showHtmlMail": {
      "en": "Hiển thị thư HTML",
      "zh": "显示HTML邮件"
    },
    "showTextMail": {
      "en": "Hiển thị văn bản thuần",
      "zh": "显示纯文本邮件"
    },
    "size": {
      "en": "Kích thước",
      "zh": "大小"
    }
  },
  "components.Turnstile": {
    "refresh": {
      "en": "Làm mới",
      "zh": "刷新"
    }
  },
  "components.SendBox": {
    "cancelMultiAction": {
      "en": "Hủy chọn nhiều",
      "zh": "取消多选"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteMailTip": {
      "en": "Bạn có chắc chắn muốn xóa thư này không?",
      "zh": "确定要删除邮件吗?"
    },
    "emptySent": {
      "en": "Chưa có thư đã gửi",
      "zh": "发件箱为空"
    },
    "multiAction": {
      "en": "Chọn nhiều",
      "zh": "多选"
    },
    "pleaseSelectMail": {
      "en": "Vui lòng chọn một thư để xem.",
      "zh": "请选择一封邮件查看。"
    },
    "refresh": {
      "en": "Làm mới",
      "zh": "刷新"
    },
    "selectAll": {
      "en": "Chọn tất cả trang này",
      "zh": "全选本页"
    },
    "showCode": {
      "en": "Chuyển chế độ xem mã gốc",
      "zh": "切换查看元数据"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "unselectAll": {
      "en": "Bỏ chọn tất cả",
      "zh": "取消全选"
    }
  },
  "components.AddressSelect": {
    "selectMailbox": {
      "en": "Chọn hộp thư",
      "zh": "选择邮箱"
    },
    "copied": {
      "en": "Đã sao chép",
      "zh": "已复制"
    },
    "copy": {
      "en": "Sao chép",
      "zh": "复制"
    },
    "localAddresses": {
      "en": "Địa chỉ email cục bộ",
      "zh": "本地邮箱地址"
    },
    "linkedMailboxes": {
      "en": "Hộp thư đã liên kết",
      "zh": "已绑定邮箱"
    }
  },
  "components.AddressCredentialModal": {
    "passwordOnlyTip": {
      "en": "Đăng nhập bằng mật khẩu hộp thư để xem Token phiên làm việc.",
      "zh": "请使用邮箱密码登录后查看当前会话 Token。"
    },
    "sessionToken": {
      "en": "Token phiên làm việc",
      "zh": "会话 Token"
    },
    "expiresAt": {
      "en": "Hết hạn lúc",
      "zh": "到期时间"
    },
    "sessionTokenTip": {
      "en": "Token này sẽ hết hạn vào thời điểm hiển thị ở trên. Vui lòng đăng nhập lại sau khi hết hạn. Liên kết đăng nhập tự động và mã QR sử dụng cùng Token này và hết hạn cùng lúc.",
      "zh": "此 Token 在上述时间到期，过期后请重新登录。自动登录链接和二维码使用同一个 Token，并在同一时间失效。"
    },
    "addressCredential": {
      "en": "Mã truy cập địa chỉ",
      "zh": "地址凭证"
    },
    "addressCredentialLabel": {
      "en": "Thông tin xác thực truy cập hộp thư",
      "zh": "邮箱访问凭证"
    },
    "addressPassword": {
      "en": "Mật khẩu hộp thư",
      "zh": "邮箱密码"
    },
    "agentAccess": {
      "en": "AI Agent",
      "zh": "AI Agent"
    },
    "agentAccessTip": {
      "en": "Sử dụng hộp thư này từ AI Agent thông qua Address JWT và API đọc thư.",
      "zh": "AI Agent 可使用 Address JWT 和 parsed-mail API 读取这个邮箱。"
    },
    "agentConfig": {
      "en": "Cấu hình Agent",
      "zh": "Agent 配置"
    },
    "agentSkill": {
      "en": "Kỹ năng Agent",
      "zh": "Agent skill"
    },
    "apiBase": {
      "en": "Địa chỉ API",
      "zh": "API 地址"
    },
    "autoLoginLink": {
      "en": "Liên kết đăng nhập tự động",
      "zh": "自动登录链接"
    },
    "autoLoginQrCode": {
      "en": "Quét mã để mở trên điện thoại",
      "zh": "手机扫码打开"
    },
    "autoLoginQrCodeTip": {
      "en": "Bất kỳ ai có mã QR này đều có thể truy cập hộp thư của bạn. Không chia sẻ cho người khác.",
      "zh": "任何获取此二维码的人都可以访问该邮箱，请勿分享。"
    },
    "copyFailed": {
      "en": "Sao chép thất bại",
      "zh": "复制失败"
    },
    "copySection": {
      "en": "Sao chép",
      "zh": "复制"
    },
    "copySuccess": {
      "en": "Đã sao chép",
      "zh": "已复制"
    },
    "currentAddress": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "docs": {
      "en": "Tài liệu",
      "zh": "文档"
    },
    "imapHost": {
      "en": "Máy chủ IMAP",
      "zh": "IMAP 主机"
    },
    "imapPort": {
      "en": "Cổng IMAP",
      "zh": "IMAP 端口"
    },
    "password": {
      "en": "Mật khẩu",
      "zh": "密码"
    },
    "plainOrProxyTls": {
      "en": "Văn bản thuần hoặc TLS qua proxy",
      "zh": "明文或代理层 TLS"
    },
    "security": {
      "en": "Bảo mật",
      "zh": "安全"
    },
    "smtpHost": {
      "en": "Máy chủ SMTP",
      "zh": "SMTP 主机"
    },
    "smtpImapAccess": {
      "en": "SMTP / IMAP",
      "zh": "SMTP / IMAP"
    },
    "smtpImapTip": {
      "en": "Dùng các thông số này trong ứng dụng email sau khi quản trị viên cấu hình proxy SMTP/IMAP. Mật khẩu có thể dùng Address JWT hiển thị tại đây hoặc mật khẩu hộp thư của bạn.",
      "zh": "管理员配置 SMTP/IMAP 代理后，可在邮件客户端中使用这些信息。密码可使用这里展示的 Address JWT，也可使用你持有的邮箱密码。"
    },
    "smtpPort": {
      "en": "Cổng SMTP",
      "zh": "SMTP 端口"
    },
    "starttls": {
      "en": "STARTTLS",
      "zh": "STARTTLS"
    },
    "tip": {
      "en": "Chỉ sử dụng các thông tin xác thực này trên ứng dụng và Agent đáng tin cậy.",
      "zh": "请只在可信的客户端和 Agent 中使用这些凭证。"
    },
    "title": {
      "en": "Thông tin xác thực & Phương thức kết nối",
      "zh": "地址凭证与连接方式"
    },
    "username": {
      "en": "Tên đăng nhập",
      "zh": "用户名"
    }
  },
  "views.user.UserMailBox": {
    "addressQueryTip": {
      "en": "Để trống để tìm tất cả địa chỉ",
      "zh": "留空查询所有地址"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    }
  },
  "views.Index": {
    "about": {
      "en": "Giới thiệu",
      "zh": "关于"
    },
    "mailboxSettings": {
      "en": "Cài đặt hộp thư",
      "zh": "邮箱设置"
    },
    "appearance": {
      "en": "Giao diện",
      "zh": "外观"
    },
    "auto_reply": {
      "en": "Tự động trả lời",
      "zh": "自动回复"
    },
    "enterSimpleMode": {
      "en": "Chế độ tối giản",
      "zh": "极简模式"
    },
    "inbox": {
      "en": "Hộp thư đến",
      "zh": "收件箱"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "s3Attachment": {
      "en": "Tệp đính kèm S3",
      "zh": "S3附件"
    },
    "saveToS3Success": {
      "en": "Lưu vào S3 thành công",
      "zh": "保存到s3成功"
    },
    "sendbox": {
      "en": "Hộp thư đi",
      "zh": "发件箱"
    },
    "sendmail": {
      "en": "Gửi thư",
      "zh": "发送邮件"
    },
    "webhookSettings": {
      "en": "Cài đặt Webhook",
      "zh": "Webhook 设置"
    }
  },
  "views.Footer": {
    "copyright": {
      "en": "Bản quyền",
      "zh": "版权所有"
    }
  },
  "views.user.UserSettings": {
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "createPasskey": {
      "en": "Tạo Passkey",
      "zh": "创建 Passkey"
    },
    "created_at": {
      "en": "Thời gian tạo",
      "zh": "创建时间"
    },
    "deletePasskey": {
      "en": "Xóa Passkey",
      "zh": "删除 Passkey"
    },
    "logout": {
      "en": "Đăng xuất",
      "zh": "退出登录"
    },
    "logoutConfirm": {
      "en": "Bạn có chắc chắn muốn đăng xuất không?",
      "zh": "确定要退出登录吗？"
    },
    "passkeyCreated": {
      "en": "Tạo Passkey thành công",
      "zh": "Passkey 创建成功"
    },
    "passkeyNamePlaceholder": {
      "en": "Nhập tên Passkey hoặc để trống để tạo ngẫu nhiên",
      "zh": "请输入 Passkey 名称或者留空自动生成"
    },
    "passkey_name": {
      "en": "Tên Passkey",
      "zh": "Passkey 名称"
    },
    "passordTip": {
      "en": "Máy chủ chỉ nhận giá trị băm (hash) của mật khẩu và không lưu mật khẩu gốc nên không thể xem hay khôi phục mật khẩu giúp bạn. Nếu quản trị viên bật xác minh email, bạn có thể đặt lại mật khẩu trong chế độ ẩn danh.",
      "zh": "服务器只会接收到密码的哈希值，不会接收到明文密码，因此无法查看或者找回您的密码, 如果管理员启用了邮件验证您可以在无痕模式重置密码"
    },
    "renamePasskey": {
      "en": "Đổi tên Passkey",
      "zh": "重命名 Passkey"
    },
    "renamePasskeyNamePlaceholder": {
      "en": "Vui lòng nhập tên Passkey mới",
      "zh": "请输入新的 Passkey 名称"
    },
    "showPasskeyList": {
      "en": "Xem danh sách Passkey",
      "zh": "查看 Passkey 列表"
    },
    "updated_at": {
      "en": "Thời gian cập nhật",
      "zh": "更新时间"
    }
  },
  "views.Header": {
    "admin": {
      "en": "Trang quản trị",
      "zh": "管理后台"
    },
    "accessHeader": {
      "en": "Mật khẩu truy cập",
      "zh": "访问密码"
    },
    "accessTip": {
      "en": "Vui lòng nhập mật khẩu truy cập trang web",
      "zh": "请输入站点访问密码"
    },
    "dark": {
      "en": "Tối",
      "zh": "深色"
    },
    "mailbox": {
      "en": "Hộp thư",
      "zh": "邮箱"
    },
    "light": {
      "en": "Sáng",
      "zh": "浅色"
    },
    "menu": {
      "en": "Danh mục",
      "zh": "菜单"
    },
    "ok": {
      "en": "Đồng ý",
      "zh": "确定"
    },
    "status": {
      "en": "Trạng thái",
      "zh": "状态"
    },
    "title": {
      "en": "Cloudflare Temp Email",
      "zh": "Cloudflare 临时邮件"
    },
    "userCenter": {
      "en": "Trung tâm người dùng",
      "zh": "用户中心"
    }
  },
  "views.user.BindAddress": {
    "logout": {
      "en": "Đăng xuất",
      "zh": "退出登录"
    }
  },
  "views.Admin": {
    "about": {
      "en": "Giới thiệu",
      "zh": "关于"
    },
    "accessHeader": {
      "en": "Mật khẩu quản trị",
      "zh": "管理员密码"
    },
    "accessTip": {
      "en": "Vui lòng nhập mật khẩu quản trị viên",
      "zh": "请输入管理员密码"
    },
    "mailbox_management": {
      "en": "Quản lý hộp thư",
      "zh": "邮箱管理"
    },
    "mailbox_list": {
      "en": "Danh sách hộp thư",
      "zh": "邮箱列表"
    },
    "mailbox_create": {
      "en": "Tạo địa chỉ email",
      "zh": "创建邮箱"
    },
    "mailbox_settings": {
      "en": "Cài đặt hộp thư chung",
      "zh": "全局邮箱设置"
    },
    "adminAccount": {
      "en": "Quản trị viên",
      "zh": "管理员"
    },
    "aiExtractSettings": {
      "en": "Cài đặt trích xuất AI",
      "zh": "AI 提取设置"
    },
    "appearance": {
      "en": "Giao diện",
      "zh": "外观"
    },
    "confirm": {
      "en": "Xác nhận",
      "zh": "确认"
    },
    "database": {
      "en": "Cơ sở dữ liệu",
      "zh": "数据库"
    },
    "ipBlacklistSettings": {
      "en": "Danh sách chặn IP",
      "zh": "IP 黑名单"
    },
    "loginMethod": {
      "en": "Phương thức đăng nhập",
      "zh": "登录方式"
    },
    "loginViaDisabledCheck": {
      "en": "Đã tắt kiểm tra mật khẩu",
      "zh": "已禁用密码检查"
    },
    "loginViaPassword": {
      "en": "Đăng nhập bằng mật khẩu quản trị",
      "zh": "管理员密码登录"
    },
    "loginViaUserAdmin": {
      "en": "Tài khoản người dùng (Quyền Admin)",
      "zh": "用户账号（管理员权限）"
    },
    "logout": {
      "en": "Đăng xuất",
      "zh": "退出登录"
    },
    "logoutConfirmContent": {
      "en": "Bạn có chắc chắn muốn đăng xuất khỏi trang quản trị không?",
      "zh": "确定要退出管理后台吗？"
    },
    "logoutConfirmTitle": {
      "en": "Xác nhận đăng xuất",
      "zh": "确认退出"
    },
    "logoutSuccess": {
      "en": "Đăng xuất thành công",
      "zh": "退出成功"
    },
    "mailWebhook": {
      "en": "Webhook thư",
      "zh": "邮件 Webhook"
    },
    "mails": {
      "en": "Tất cả thư",
      "zh": "邮件"
    },
    "maintenance": {
      "en": "Bảo trì & Dọn dẹp",
      "zh": "维护"
    },
    "ok": {
      "en": "Đồng ý",
      "zh": "确定"
    },
    "qucickSetup": {
      "en": "Thiết lập nhanh",
      "zh": "快速设置"
    },
    "redeemCodes": {
      "en": "Mã quy đổi",
      "zh": "兑换码"
    },
    "roleAddressConfig": {
      "en": "Cấu hình địa chỉ theo vai trò",
      "zh": "角色地址配置"
    },
    "sendBox": {
      "en": "Hộp thư đi",
      "zh": "发件箱"
    },
    "sendMail": {
      "en": "Gửi thư",
      "zh": "发送邮件"
    },
    "senderAccess": {
      "en": "Kiểm soát quyền gửi thư",
      "zh": "发件权限控制"
    },
    "statistics": {
      "en": "Thống kê",
      "zh": "统计"
    },
    "telegram": {
      "en": "Bot Telegram",
      "zh": "电报机器人"
    },
    "unknow": {
      "en": "Thư không rõ người nhận",
      "zh": "无收件人邮件"
    },
    "user": {
      "en": "Người dùng",
      "zh": "用户"
    },
    "userOauth2Settings": {
      "en": "Cài đặt Oauth2",
      "zh": "Oauth2 设置"
    },
    "user_management": {
      "en": "Quản lý người dùng",
      "zh": "用户管理"
    },
    "user_settings": {
      "en": "Cài đặt người dùng",
      "zh": "用户设置"
    },
    "webhookSettings": {
      "en": "Cài đặt Webhook",
      "zh": "Webhook 设置"
    },
    "workerconfig": {
      "en": "Cấu hình Worker",
      "zh": "Worker 配置"
    }
  },
  "views.admin.RedeemCodes": {
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "amount": {
      "en": "Lượt gửi thư",
      "zh": "发信额度"
    },
    "batchCreate": {
      "en": "Tạo hàng loạt",
      "zh": "批量生成"
    },
    "countLimit": {
      "en": "Tạo tối đa 1-{max} mã mỗi lần.",
      "zh": "每次可生成 1-{max} 个兑换码。"
    },
    "createdResult": {
      "en": "Đã tạo mã quy đổi: {created} mã.",
      "zh": "已生成兑换码：{created} 个。"
    },
    "copy": {
      "en": "Sao chép",
      "zh": "复制"
    },
    "copied": {
      "en": "Đã sao chép mã quy đổi",
      "zh": "兑换码已复制"
    },
    "copyFailed": {
      "en": "Không thể sao chép mã quy đổi",
      "zh": "复制兑换码失败"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteConfirm": {
      "en": "Xóa mã quy đổi này?",
      "zh": "确定删除这个兑换码吗？"
    },
    "downloadCsv": {
      "en": "Tải tệp CSV",
      "zh": "下载 CSV"
    },
    "edit": {
      "en": "Sửa",
      "zh": "编辑"
    },
    "emptyPrefix": {
      "en": "Không tiền tố",
      "zh": "无前缀"
    },
    "emptyPrefixTip": {
      "en": "Để trống để đổi hộp thư không có tiền tố cố định",
      "zh": "留空即兑换无前缀邮箱地址"
    },
    "enabled": {
      "en": "Bật",
      "zh": "启用"
    },
    "expiresAt": {
      "en": "Hết hạn lúc",
      "zh": "有效期至"
    },
    "expired": {
      "en": "Đã hết hạn",
      "zh": "已过期"
    },
    "export": {
      "en": "Xuất dữ liệu",
      "zh": "导出"
    },
    "exportLimit": {
      "en": "Số dòng xuất (tối đa {max})",
      "zh": "导出条数（上限 {max}）"
    },
    "generationCount": {
      "en": "Số lượng cần tạo",
      "zh": "生成数量"
    },
    "generate": {
      "en": "Tạo mã",
      "zh": "生成"
    },
    "invalidExpiration": {
      "en": "Vui lòng chọn thời gian hết hạn trong tương lai",
      "zh": "请选择未来的有效期"
    },
    "invalidPrefix": {
      "en": "Chỉ dùng chữ cái và chữ số, tối đa {max} ký tự. Để trống nếu không dùng tiền tố.",
      "zh": "前缀仅支持英文字母和数字，最多 {max} 个字符；留空表示无前缀。"
    },
    "roleRequired": {
      "en": "Chọn vai trò",
      "zh": "请选择角色"
    },
    "code": {
      "en": "Mã quy đổi",
      "zh": "兑换码"
    },
    "no": {
      "en": "Không",
      "zh": "否"
    },
    "prefix": {
      "en": "Tiền tố địa chỉ",
      "zh": "地址前缀"
    },
    "redeemedAt": {
      "en": "Thời gian quy đổi",
      "zh": "兑换时间"
    },
    "redeemedUser": {
      "en": "Tài khoản nhận",
      "zh": "兑换账号"
    },
    "resultAddress": {
      "en": "Hộp thư đã đổi",
      "zh": "已兑换邮箱"
    },
    "role": {
      "en": "Vai trò",
      "zh": "角色"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "saved": {
      "en": "Đã lưu",
      "zh": "保存成功"
    },
    "search": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "searchPlaceholder": {
      "en": "Tìm mã quy đổi",
      "zh": "搜索兑换码"
    },
    "targetAddress": {
      "en": "Hộp thư nhận",
      "zh": "兑换邮箱"
    },
    "type": {
      "en": "Loại",
      "zh": "类型"
    },
    "typeFilter": {
      "en": "Loại mã quy đổi",
      "zh": "兑换码类型"
    },
    "typeAddress": {
      "en": "Hộp thư riêng",
      "zh": "专属邮箱"
    },
    "typeBalance": {
      "en": "Lượt gửi thư",
      "zh": "发信额度"
    },
    "typeRole": {
      "en": "Quyền lợi vai trò",
      "zh": "角色权益"
    },
    "valid": {
      "en": "Còn hiệu lực",
      "zh": "有效"
    },
    "yes": {
      "en": "Có",
      "zh": "是"
    }
  },
  "views.User": {
    "address_management": {
      "en": "Quản lý hộp thư",
      "zh": "邮箱管理"
    },
    "bind_address": {
      "en": "Liên kết địa chỉ email",
      "zh": "绑定邮箱地址"
    },
    "send_mail": {
      "en": "Gửi thư",
      "zh": "发送邮件"
    },
    "user_mail_box_tab": {
      "en": "Hộp thư đến",
      "zh": "收件箱"
    },
    "user_settings": {
      "en": "Cài đặt người dùng",
      "zh": "用户设置"
    }
  },
  "views.user.UserSendBox": {
    "noAddress": {
      "en": "Vui lòng chọn một địa chỉ email đã liên kết để tiếp tục",
      "zh": "请选择一个已绑定的邮箱地址"
    },
    "sendbox": {
      "en": "Hộp thư đi",
      "zh": "发件箱"
    }
  },
  "views.user.UserLogin": {
    "cannotForgotPassword": {
      "en": "Chức năng xác minh email hoặc đăng ký đang tắt, không thể đặt lại mật khẩu, vui lòng liên hệ quản trị viên",
      "zh": "未开启邮箱验证或未开启注册功能，无法重置密码，请联系管理员"
    },
    "email": {
      "en": "Email tài khoản",
      "zh": "用户邮箱"
    },
    "forgotPassword": {
      "en": "Quên mật khẩu",
      "zh": "忘记密码"
    },
    "login": {
      "en": "Đăng nhập",
      "zh": "登录"
    },
    "loginWith": {
      "en": "Đăng nhập bằng {provider}",
      "zh": "使用 {provider} 登录"
    },
    "loginWithPasskey": {
      "en": "Đăng nhập bằng Passkey",
      "zh": "使用 Passkey 登录"
    },
    "password": {
      "en": "Mật khẩu",
      "zh": "密码"
    },
    "pleaseCompleteTurnstile": {
      "en": "Vui lòng hoàn thành xác minh con người",
      "zh": "请完成人机验证"
    },
    "pleaseInput": {
      "en": "Vui lòng nhập email tài khoản và mật khẩu",
      "zh": "请输入用户邮箱和密码"
    },
    "pleaseInputCode": {
      "en": "Vui lòng nhập mã xác minh",
      "zh": "请输入验证码"
    },
    "pleaseInputEmail": {
      "en": "Vui lòng nhập email tài khoản",
      "zh": "请输入用户邮箱"
    },
    "pleaseLogin": {
      "en": "Vui lòng đăng nhập",
      "zh": "请登录"
    },
    "register": {
      "en": "Đăng ký",
      "zh": "注册"
    },
    "resetPassword": {
      "en": "Đặt lại mật khẩu",
      "zh": "重置密码"
    },
    "sendVerificationCode": {
      "en": "Gửi mã xác minh",
      "zh": "发送验证码"
    },
    "verifyCode": {
      "en": "Mã xác minh",
      "zh": "验证码"
    },
    "verifyCodeSent": {
      "en": "Đã gửi mã xác minh, hết hạn sau {timeout} giây",
      "zh": "验证码已发送, {timeout} 秒后失效"
    },
    "waitforVerifyCode": {
      "en": "Chờ {timeout} giây",
      "zh": "等待{timeout}秒"
    }
  },
  "views.user.UserBar": {
    "currentUser": {
      "en": "Người dùng hiện tại",
      "zh": "当前用户"
    },
    "fetchUserSettingsError": {
      "en": "Mật khẩu đăng nhập không hợp lệ hoặc tài khoản không tồn tại, cũng có thể do lỗi kết nối mạng, vui lòng thử lại sau.",
      "zh": "登录信息已过期或账号不存在，也可能是网络连接异常，请稍后再尝试。"
    }
  },
  "views.user.AddressManagement": {
    "expires_at": {
      "en": "Hết hạn lúc",
      "zh": "过期时间"
    },
    "expiredPendingDeletion": {
      "en": "Đã hết hạn (Chờ xóa)",
      "zh": "已过期（待删除）"
    },
    "neverExpires": {
      "en": "Vĩnh viễn",
      "zh": "永不过期"
    },
    "unbindPasswordTip": {
      "en": "Lưu lại mật khẩu hộp thư trước khi hủy liên kết để bạn có thể đăng nhập lại sau.",
      "zh": "解绑前请保存邮箱密码，以便之后重新登录。"
    },
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "addressQueryTip": {
      "en": "Để trống để tìm tất cả địa chỉ email",
      "zh": "留空查询所有邮箱地址"
    },
    "address": {
      "en": "Danh sách hộp thư",
      "zh": "邮箱列表"
    },
    "openMailbox": {
      "en": "Mở hộp thư",
      "zh": "进入邮箱"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "create_or_bind": {
      "en": "Thêm hộp thư",
      "zh": "添加邮箱"
    },
    "mail_count": {
      "en": "Số thư",
      "zh": "邮件数量"
    },
    "itemCount": {
      "en": "Tổng số",
      "zh": "总数"
    },
    "invalidQuery": {
      "en": "Từ khóa tìm kiếm tối đa 100 ký tự và không được chứa % hoặc _",
      "zh": "搜索词最长 100 个字符，且不能包含 % 或 _"
    },
    "emailAddress": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "send_count": {
      "en": "Số thư đã gửi",
      "zh": "发送数量"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "targetUserEmail": {
      "en": "Email người dùng nhận",
      "zh": "目标用户邮箱"
    },
    "transferAddress": {
      "en": "Chuyển nhượng hộp thư",
      "zh": "转移邮箱"
    },
    "transferAddressTip": {
      "en": "Chuyển địa chỉ sang người dùng khác sẽ xóa địa chỉ khỏi tài khoản của bạn. Bạn có chắc chắn muốn chuyển không?",
      "zh": "转移地址到其他用户将会从你的账户中移除此地址并转移给其他用户。确定要转移地址吗？"
    },
    "unbindAddress": {
      "en": "Hủy liên kết hộp thư",
      "zh": "解绑邮箱"
    },
    "unbindAddressTip": {
      "en": "Trước khi hủy liên kết, vui lòng chuyển sang địa chỉ email này và lưu lại thông tin xác thực.",
      "zh": "解绑前请切换到此邮箱地址并保存邮箱地址凭证。"
    }
  },
  "views.index.AccountSettings": {
    "mailAiAssistant": {
      "en": "Trợ lý AI cho email",
      "zh": "邮件 AI 助手"
    },
    "translationLanguage": {
      "en": "Ngôn ngữ dịch",
      "zh": "翻译目标语言"
    },
    "followInterfaceLanguage": {
      "en": "Theo ngôn ngữ giao diện",
      "zh": "跟随界面语言"
    },
    "changePassword": {
      "en": "Đổi mật khẩu hộp thư",
      "zh": "修改邮箱密码"
    },
    "clearInbox": {
      "en": "Dọn sạch hộp thư đến",
      "zh": "清空收件箱"
    },
    "clearInboxConfirm": {
      "en": "Bạn có chắc chắn muốn xóa toàn bộ thư trong hộp thư đến không?",
      "zh": "确定要清空你收件箱中的所有邮件吗？"
    },
    "clearSentItems": {
      "en": "Dọn sạch hộp thư đi",
      "zh": "清空发件箱"
    },
    "clearSentItemsConfirm": {
      "en": "Bạn có chắc chắn muốn xóa toàn bộ thư trong hộp thư đi không?",
      "zh": "确定要清空你发件箱中的所有邮件吗？"
    },
    "confirmPassword": {
      "en": "Xác nhận mật khẩu",
      "zh": "确认密码"
    },
    "deleteMailbox": {
      "en": "Xóa hộp thư",
      "zh": "删除邮箱"
    },
    "deleteAccountConfirm": {
      "en": "Bạn có chắc chắn muốn xóa địa chỉ email này và toàn bộ thư bên trong không? Thao tác này không xóa tài khoản người dùng của bạn.",
      "zh": "确定要删除当前邮箱地址及其中的所有邮件吗？此操作不会删除你的用户账号。"
    },
    "logout": {
      "en": "Đăng xuất khỏi hộp thư",
      "zh": "退出邮箱登录"
    },
    "logoutConfirm": {
      "en": "Bạn có chắc chắn muốn đăng xuất khỏi địa chỉ email hiện tại không?",
      "zh": "确定要退出当前邮箱地址的登录吗？"
    },
    "newPassword": {
      "en": "Mật khẩu mới",
      "zh": "新密码"
    },
    "passwordChanged": {
      "en": "Đổi mật khẩu thành công",
      "zh": "密码修改成功"
    },
    "passwordMismatch": {
      "en": "Mật khẩu xác nhận không khớp",
      "zh": "密码不匹配"
    },
    "showAddressCredential": {
      "en": "Thông tin xác thực & Kết nối",
      "zh": "地址凭证与连接方式"
    },
    "showSessionToken": {
      "en": "Xem Token phiên làm việc",
      "zh": "查看当前会话 Token"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    }
  },
  "views.user.UserOauth2Callback": {
    "codeNotFound": {
      "en": "Không tìm thấy mã ủy quyền",
      "zh": "未找到授权码"
    },
    "logging": {
      "en": "Đang đăng nhập...",
      "zh": "登录中..."
    },
    "stateNotMatch": {
      "en": "Trạng thái (state) không khớp",
      "zh": "state 不匹配"
    }
  },
  "views.index.Attachment": {
    "action": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteConfirm": {
      "en": "Bạn có chắc chắn muốn xóa tệp đính kèm này không?",
      "zh": "确定要删除此附件吗？"
    },
    "deleteSuccess": {
      "en": "Đã xóa thành công",
      "zh": "删除成功"
    },
    "download": {
      "en": "Tải xuống",
      "zh": "下载"
    }
  },
  "views.index.AutoReply": {
    "autoReply": {
      "en": "Tự động trả lời",
      "zh": "自动回复"
    },
    "enableAutoReply": {
      "en": "Bật tự động trả lời",
      "zh": "启用自动回复"
    },
    "name": {
      "en": "Tên hiển thị",
      "zh": "名称"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "settings": {
      "en": "Cài đặt",
      "zh": "设置"
    },
    "sourcePrefix": {
      "en": "Lọc người gửi",
      "zh": "发件人过滤"
    },
    "sourcePrefixPlaceholder": {
      "en": "Để trống = tất cả, khớp tiền tố, hoặc /regex/",
      "zh": "留空=全部匹配，前缀匹配，或 /正则/"
    },
    "subject": {
      "en": "Tiêu đề",
      "zh": "主题"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    }
  },
  "views.index.SendMail": {
    "balanceUnavailable": {
      "en": "Địa chỉ này không có lượt gửi thư",
      "zh": "当前地址暂无发信额度"
    },
    "composeMail": {
      "en": "Soạn thư mới",
      "zh": "写邮件"
    },
    "content": {
      "en": "Nội dung",
      "zh": "内容"
    },
    "contentEmpty": {
      "en": "Nội dung không được để trống",
      "zh": "内容不能为空"
    },
    "contentPlaceholder": {
      "en": "Nhập nội dung thư của bạn...",
      "zh": "输入邮件正文..."
    },
    "draftSaved": {
      "en": "Đã lưu bản nháp trên trình duyệt này",
      "zh": "草稿已保存在当前浏览器"
    },
    "edit": {
      "en": "Soạn thảo",
      "zh": "编辑"
    },
    "fromName": {
      "en": "Tên và địa chỉ của bạn, để trống Tên sẽ dùng địa chỉ email",
      "zh": "你的名称和地址，名称不填写则使用邮箱地址"
    },
    "html": {
      "en": "HTML",
      "zh": "HTML"
    },
    "options": {
      "en": "Tùy chọn",
      "zh": "选项"
    },
    "preview": {
      "en": "Xem trước",
      "zh": "预览"
    },
    "requestAccess": {
      "en": "Yêu cầu quyền gửi thư",
      "zh": "申请发信权限"
    },
    "requestAccessTip": {
      "en": "Quyền gửi thư và hạn mức được quản lý riêng cho từng địa chỉ email. Địa chỉ hiện tại {address} chưa có hạn mức. Hãy gửi yêu cầu cấp quyền hoặc liên hệ quản trị viên.",
      "zh": "发信权限和额度按邮箱地址独立管理。当前地址 {address} 暂无可用额度，请为此地址申请发信权限或联系管理员。"
    },
    "requestSuccess": {
      "en": "Đã gửi yêu cầu cấp quyền gửi thư cho địa chỉ hiện tại",
      "zh": "已为当前地址提交发信权限申请"
    },
    "recipientAddress": {
      "en": "Địa chỉ người nhận",
      "zh": "收件人邮箱"
    },
    "recipientName": {
      "en": "Tên người nhận (tùy chọn)",
      "zh": "收件人名称（可选）"
    },
    "rich text": {
      "en": "Văn bản định dạng",
      "zh": "富文本"
    },
    "send": {
      "en": "Gửi",
      "zh": "发送"
    },
    "send_balance": {
      "en": "Số lượt gửi còn lại của địa chỉ này",
      "zh": "当前地址剩余发信额度"
    },
    "senderAddress": {
      "en": "Địa chỉ người gửi",
      "zh": "发件邮箱"
    },
    "senderName": {
      "en": "Tên người gửi (tùy chọn)",
      "zh": "发件人名称（可选）"
    },
    "subject": {
      "en": "Tiêu đề",
      "zh": "主题"
    },
    "subjectEmpty": {
      "en": "Tiêu đề không được để trống",
      "zh": "主题不能为空"
    },
    "successSend": {
      "en": "Vui lòng kiểm tra hộp thư đi. Nếu gửi thất bại, hãy kiểm tra số lượt gửi hoặc thử lại sau.",
      "zh": "请查看您的发件箱, 如果失败, 请检查您的余额或稍后重试。"
    },
    "text": {
      "en": "Văn bản thuần",
      "zh": "纯文本"
    },
    "toMailEmpty": {
      "en": "Địa chỉ người nhận không được để trống",
      "zh": "收件人地址不能为空"
    },
    "toName": {
      "en": "Tên và địa chỉ người nhận, để trống Tên sẽ dùng địa chỉ email",
      "zh": "收件人名称和地址，名称不填写则使用邮箱地址"
    },
    "tooLarge": {
      "en": "Tệp quá lớn, vui lòng tải lên tệp nhỏ hơn 1MB.",
      "zh": "文件过大, 请上传小于1MB的文件。"
    }
  },
  "views.index.SimpleIndex": {
    "mailboxSettings": {
      "en": "Cài đặt hộp thư",
      "zh": "邮箱设置"
    },
    "addressCopied": {
      "en": "Đã sao chép địa chỉ thành công",
      "zh": "地址复制成功"
    },
    "addressCredential": {
      "en": "Mã truy cập địa chỉ email",
      "zh": "邮箱地址凭证"
    },
    "addressCredentialTip": {
      "en": "Vui lòng sao chép Mã truy cập địa chỉ email để dùng đăng nhập lại vào hộp thư của bạn",
      "zh": "请复制邮箱地址凭证，你可以使用它登录你的邮箱。"
    },
    "copyAddress": {
      "en": "Sao chép",
      "zh": "复制"
    },
    "deleteSuccess": {
      "en": "Đã xóa thư thành công",
      "zh": "邮件删除成功"
    },
    "exitSimpleIndex": {
      "en": "Thoát tối giản",
      "zh": "退出极简"
    },
    "mailCount": {
      "en": "{current} / {total} thư",
      "zh": "{current} / {total} 封邮件"
    },
    "nextPage": {
      "en": "Trang sau",
      "zh": "下一页"
    },
    "noMails": {
      "en": "Chưa có thư nào",
      "zh": "暂无邮件"
    },
    "prevPage": {
      "en": "Trang trước",
      "zh": "上一页"
    },
    "readStatusUpdated": {
      "en": "Đã cập nhật trạng thái đọc",
      "zh": "已读状态已更新"
    },
    "refreshAfter": {
      "en": "Làm mới sau {msg} giây",
      "zh": "{msg}秒后刷新"
    },
    "refreshMails": {
      "en": "Làm mới",
      "zh": "刷新"
    },
    "refreshSuccess": {
      "en": "Đã làm mới hộp thư",
      "zh": "邮件刷新成功"
    }
  },
  "views.index.TelegramAddress": {
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "address": {
      "en": "Địa chỉ",
      "zh": "地址"
    },
    "bind": {
      "en": "Liên kết",
      "zh": "绑定"
    },
    "bindAddressSuccess": {
      "en": "Liên kết địa chỉ thành công",
      "zh": "绑定地址成功"
    },
    "changeMailAddress": {
      "en": "Đổi địa chỉ email",
      "zh": "切换邮箱地址"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "unbindMailAddress": {
      "en": "Hủy liên kết địa chỉ",
      "zh": "解绑邮箱地址"
    }
  },
  "views.index.AddressBar": {
    "addressCredential": {
      "en": "Mã truy cập địa chỉ email",
      "zh": "邮箱地址凭证"
    },
    "addressCredentialTip": {
      "en": "Vui lòng sao chép Mã truy cập địa chỉ email để dùng đăng nhập lại vào hộp thư của bạn.",
      "zh": "请复制邮箱地址凭证，你可以使用它登录你的邮箱。"
    },
    "addressManage": {
      "en": "Quản lý hộp thư",
      "zh": "邮箱管理"
    },
    "addressPassword": {
      "en": "Mật khẩu hộp thư",
      "zh": "邮箱密码"
    },
    "fetchAddressError": {
      "en": "Mã truy cập không hợp lệ hoặc địa chỉ email không tồn tại, cũng có thể do lỗi kết nối mạng, vui lòng thử lại sau.",
      "zh": "邮箱地址凭证无效或邮箱地址不存在，也可能是网络连接异常，请稍后再尝试。"
    },
    "linkWithAddressCredential": {
      "en": "Liên kết mở trực tiếp hộp thư",
      "zh": "打开即可自动登录邮箱的链接"
    },
    "ok": {
      "en": "Đồng ý",
      "zh": "确定"
    },
    "userCenter": {
      "en": "Trung tâm người dùng",
      "zh": "用户中心"
    }
  },
  "views.admin.SendBox": {
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "queryTip": {
      "en": "Nhập địa chỉ để tìm, để trống để xem tất cả",
      "zh": "请输入地址查询, 留空则查询所有"
    }
  },
  "views.admin.AiExtractSettings": {
    "allowList": {
      "en": "Danh sách trắng địa chỉ (Nhập địa chỉ và nhấn Enter, hỗ trợ ký tự đại diện)",
      "zh": "地址白名单 (请输入地址并回车，支持通配符)"
    },
    "allowListTip": {
      "en": "Ký tự * khớp mọi chuỗi ký tự, ví dụ *{'@'}example.com khớp toàn bộ địa chỉ thuộc tên miền example.com",
      "zh": "通配符 * 可匹配任意字符，如 *{'@'}example.com 可匹配 example.com 域名下的所有地址"
    },
    "disabledTip": {
      "en": "Khi tắt, tính năng trích xuất AI sẽ xử lý cho tất cả địa chỉ email",
      "zh": "未启用时，所有邮箱地址都可使用 AI 提取功能"
    },
    "enableAllowList": {
      "en": "Bật danh sách trắng địa chỉ",
      "zh": "启用地址白名单"
    },
    "enableAllowListTip": {
      "en": "Khi bật, tính năng trích xuất AI chỉ xử lý thư gửi tới các địa chỉ trong danh sách trắng",
      "zh": "启用后，AI 提取功能仅对白名单中的邮箱地址生效"
    },
    "manualInputPrompt": {
      "en": "Nhập và nhấn Enter để thêm",
      "zh": "输入后按回车键添加"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Thành công",
      "zh": "成功"
    },
    "title": {
      "en": "Cài đặt trích xuất email bằng AI",
      "zh": "AI 邮件提取设置"
    }
  },
  "views.admin.SendMail": {
    "adminComposeTip": {
      "en": "Gửi thư từ một địa chỉ email đã cấu hình",
      "zh": "使用已配置的邮箱地址发信"
    },
    "composeMail": {
      "en": "Soạn thư mới",
      "zh": "写邮件"
    },
    "content": {
      "en": "Nội dung",
      "zh": "内容"
    },
    "contentEmpty": {
      "en": "Nội dung không được để trống",
      "zh": "内容不能为空"
    },
    "contentPlaceholder": {
      "en": "Nhập nội dung thư của bạn...",
      "zh": "输入邮件正文..."
    },
    "draftSaved": {
      "en": "Đã lưu bản nháp trên trình duyệt này",
      "zh": "草稿已保存在当前浏览器"
    },
    "edit": {
      "en": "Soạn thảo",
      "zh": "编辑"
    },
    "fromMailEmpty": {
      "en": "Địa chỉ người gửi không được để trống",
      "zh": "发件人地址不能为空"
    },
    "fromName": {
      "en": "Tên và địa chỉ của bạn, để trống Tên sẽ dùng địa chỉ email",
      "zh": "你的名称和地址，名称不填写则使用邮箱地址"
    },
    "html": {
      "en": "HTML",
      "zh": "HTML"
    },
    "options": {
      "en": "Tùy chọn",
      "zh": "选项"
    },
    "preview": {
      "en": "Xem trước",
      "zh": "预览"
    },
    "recipientAddress": {
      "en": "Địa chỉ người nhận",
      "zh": "收件人邮箱"
    },
    "recipientName": {
      "en": "Tên người nhận (tùy chọn)",
      "zh": "收件人名称（可选）"
    },
    "rich text": {
      "en": "Văn bản định dạng",
      "zh": "富文本"
    },
    "send": {
      "en": "Gửi",
      "zh": "发送"
    },
    "senderAddress": {
      "en": "Địa chỉ người gửi",
      "zh": "发件邮箱"
    },
    "senderName": {
      "en": "Tên người gửi (tùy chọn)",
      "zh": "发件人名称（可选）"
    },
    "subject": {
      "en": "Tiêu đề",
      "zh": "主题"
    },
    "subjectEmpty": {
      "en": "Tiêu đề không được để trống",
      "zh": "主题不能为空"
    },
    "successSend": {
      "en": "Vui lòng kiểm tra hộp thư đi. Nếu gửi thất bại, vui lòng thử lại sau.",
      "zh": "请查看您的发件箱, 如果失败, 请检查稍后重试。"
    },
    "text": {
      "en": "Văn bản thuần",
      "zh": "纯文本"
    },
    "toMailEmpty": {
      "en": "Địa chỉ người nhận không được để trống",
      "zh": "收件人地址不能为空"
    },
    "toName": {
      "en": "Tên và địa chỉ người nhận, để trống Tên sẽ dùng địa chỉ email",
      "zh": "收件人名称和地址，名称不填写则使用邮箱地址"
    },
    "tooLarge": {
      "en": "Tệp quá lớn, vui lòng tải lên tệp nhỏ hơn 1MB.",
      "zh": "文件过大, 请上传小于1MB的文件。"
    }
  },
  "views.admin.Account": {
    "expires_at": {
      "en": "Hết hạn lúc",
      "zh": "过期时间"
    },
    "expiredPendingDeletion": {
      "en": "Đã hết hạn (Chờ xóa)",
      "zh": "已过期（待删除）"
    },
    "neverExpires": {
      "en": "Vĩnh viễn",
      "zh": "永不过期"
    },
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "addressCredential": {
      "en": "Mã truy cập địa chỉ email",
      "zh": "邮箱地址凭证"
    },
    "addressCredentialTip": {
      "en": "Vui lòng sao chép Mã truy cập địa chỉ email để dùng đăng nhập vào hộp thư.",
      "zh": "请复制邮箱地址凭证，你可以使用它登录你的邮箱。"
    },
    "addressQueryTip": {
      "en": "Để trống để tìm tất cả địa chỉ email",
      "zh": "留空查询所有邮箱地址"
    },
    "clearInbox": {
      "en": "Dọn hộp thư đến",
      "zh": "清空收件箱"
    },
    "clearInboxTip": {
      "en": "Bạn có chắc chắn muốn xóa toàn bộ thư đến của địa chỉ này không?",
      "zh": "确定要清空这个邮箱的收件箱吗？"
    },
    "clearSentItems": {
      "en": "Dọn hộp thư đi",
      "zh": "清空发件箱"
    },
    "clearSentItemsTip": {
      "en": "Bạn có chắc chắn muốn xóa toàn bộ thư đi của địa chỉ này không?",
      "zh": "确定要清空这个邮箱的发件箱吗？"
    },
    "created_at": {
      "en": "Thời gian tạo",
      "zh": "创建时间"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteMailbox": {
      "en": "Xóa hộp thư",
      "zh": "删除邮箱"
    },
    "deleteTip": {
      "en": "Bạn có chắc chắn muốn xóa hộp thư này không?",
      "zh": "确定要删除这个邮箱吗？"
    },
    "itemCount": {
      "en": "Tổng số",
      "zh": "总数"
    },
    "mail_count": {
      "en": "Số thư",
      "zh": "邮件数量"
    },
    "multiClearInbox": {
      "en": "Dọn hộp thư đến hàng loạt",
      "zh": "批量清空收件箱"
    },
    "multiClearInboxTip": {
      "en": "Bạn có chắc chắn muốn xóa sạch hộp thư đến của các địa chỉ đã chọn?",
      "zh": "确定要清空选中邮箱的收件箱吗？"
    },
    "multiClearSentItems": {
      "en": "Dọn hộp thư đi hàng loạt",
      "zh": "批量清空发件箱"
    },
    "multiClearSentItemsTip": {
      "en": "Bạn có chắc chắn muốn xóa sạch hộp thư đi của các địa chỉ đã chọn?",
      "zh": "确定要清空选中邮箱的发件箱吗？"
    },
    "multiDelete": {
      "en": "Xóa hàng loạt",
      "zh": "批量删除"
    },
    "multiDeleteTip": {
      "en": "Bạn có chắc chắn muốn xóa các địa chỉ đã chọn không?",
      "zh": "确定要删除选中的邮箱吗？"
    },
    "emailAddress": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "newPassword": {
      "en": "Mật khẩu mới",
      "zh": "新密码"
    },
    "passwordResetSuccess": {
      "en": "Đặt lại mật khẩu thành công",
      "zh": "密码重置成功"
    },
    "pleaseSelectAddress": {
      "en": "Vui lòng chọn hộp thư",
      "zh": "请选择邮箱"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "resetPassword": {
      "en": "Đặt lại mật khẩu",
      "zh": "重置密码"
    },
    "selectAll": {
      "en": "Chọn tất cả trang này",
      "zh": "全选本页"
    },
    "selectedItems": {
      "en": "Đã chọn",
      "zh": "已选择"
    },
    "send_count": {
      "en": "Số thư gửi",
      "zh": "发送数量"
    },
    "showCredential": {
      "en": "Xem mã truy cập hộp thư",
      "zh": "查看邮箱地址凭证"
    },
    "source_meta": {
      "en": "Nguồn tạo",
      "zh": "来源"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "unselectAll": {
      "en": "Bỏ chọn tất cả",
      "zh": "取消全选"
    },
    "updated_at": {
      "en": "Thời gian cập nhật",
      "zh": "更新时间"
    },
    "viewMails": {
      "en": "Xem thư đến",
      "zh": "查看邮件"
    },
    "viewSendBox": {
      "en": "Xem thư đi",
      "zh": "查看发件箱"
    }
  },
  "views.admin.UserOauth2Settings": {
    "addOauth2": {
      "en": "Thêm Oauth2",
      "zh": "添加 Oauth2"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "enable": {
      "en": "Bật",
      "zh": "启用"
    },
    "enableEmailFormat": {
      "en": "Bật chuyển đổi định dạng email",
      "zh": "启用邮箱格式转换"
    },
    "enableMailAllowList": {
      "en": "Bật danh sách trắng địa chỉ email (Có thể nhập thủ công)",
      "zh": "启用邮件地址白名单(可手动输入, 回车增加)"
    },
    "icon": {
      "en": "Biểu tượng (SVG, vui lòng đảm bảo nguồn đáng tin cậy)",
      "zh": "图标 (SVG, 请确保来源可信)"
    },
    "iconPreview": {
      "en": "Xem trước",
      "zh": "预览"
    },
    "mailAllowList": {
      "en": "Danh sách trắng địa chỉ email",
      "zh": "邮件地址白名单"
    },
    "manualInputPrompt": {
      "en": "Nhập và nhấn Enter để thêm",
      "zh": "输入后按回车键添加"
    },
    "name": {
      "en": "Tên",
      "zh": "名称"
    },
    "oauth2Type": {
      "en": "Loại Oauth2",
      "zh": "Oauth2 类型"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Lưu thành công",
      "zh": "保存成功"
    },
    "tip": {
      "en": "Đăng nhập bên thứ ba sẽ tự động dùng email của người dùng để đăng ký tài khoản (trùng email được tính là cùng một tài khoản), bạn cũng có thể đặt mật khẩu qua mục Quên mật khẩu",
      "zh": "第三方登录会自动使用用户邮箱注册账号(邮箱相同将视为同一账号), 此账号和注册的账号相同, 也可以通过忘记密码设置密码"
    },
    "userEmailFormat": {
      "en": "Biểu thức Regex cho email",
      "zh": "邮箱正则表达式"
    },
    "userEmailFormatTip": {
      "en": "Dùng regex để chuyển đổi email. Ví dụ: ^(.+)@old\\.com$ thành $1@new.com",
      "zh": "使用正则转换邮箱。示例: ^(.+)@old\\.com$ 配合 $1@new.com"
    },
    "userEmailReplace": {
      "en": "Mẫu thay thế",
      "zh": "替换模板"
    }
  },
  "views.admin.Statistics": {
    "refresh": { "en": "Làm mới", "zh": "刷新" },
    "dateRange": { "en": "Khoảng thời gian", "zh": "时间范围" },
    "days7": { "en": "7 ngày qua", "zh": "近 7 天" },
    "days30": { "en": "30 ngày qua", "zh": "近 30 天" },
    "today": { "en": "Hôm nay", "zh": "今天" },
    "rangeLimit": { "en": "Chọn khoảng thời gian tối đa 30 ngày.", "zh": "单次最多查看 30 天，请缩小日期范围。" },
    "rangeHelp": { "en": "Tối đa 30 ngày", "zh": "最多 30 天" },
    "applyRange": { "en": "Áp dụng", "zh": "应用" },
    "received": { "en": "Thư đã nhận", "zh": "接收邮件数" },
    "newAddresses": { "en": "Hộp thư đã tạo", "zh": "邮箱创建数" },
    "sent": { "en": "Thư đã gửi", "zh": "发送邮件数" },
    "newUsers": { "en": "Người dùng đăng ký", "zh": "用户注册数" },
    "chartLabel": { "en": "{title}: {count}", "zh": "{title}：{count}" },
    "loadError": { "en": "Không thể tải thống kê. Vui lòng thử làm mới.", "zh": "统计加载失败，请刷新重试。" },
    "activeAddressCount7days": { "en": "Hộp thư hoạt động (7 ngày)", "zh": "7 天活跃邮箱" },
    "activeAddressCount30days": { "en": "Hộp thư hoạt động (30 ngày)", "zh": "30 天活跃邮箱" },
    "activeUserCount7days": { "en": "Người dùng hoạt động (7 ngày)", "zh": "7 天活跃用户" },
    "activeUserCount30days": { "en": "Người dùng hoạt động (30 ngày)", "zh": "30 天活跃用户" },
    "addressCount": {
      "en": "Tổng số hộp thư",
      "zh": "邮箱总数"
    },
    "mailCount": {
      "en": "Tổng số thư",
      "zh": "邮件总数"
    },
    "sendMailCount": {
      "en": "Tổng thư đã gửi",
      "zh": "发件总数"
    },
    "userCount": {
      "en": "Tổng số người dùng",
      "zh": "用户总数"
    }
  },
  "views.admin.SenderAccess": {
    "action": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "address": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "balance": {
      "en": "Hạn mức",
      "zh": "余额"
    },
    "created_at": {
      "en": "Thời gian tạo",
      "zh": "创建时间"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteTip": {
      "en": "Bạn có chắc chắn muốn xóa mục này không?",
      "zh": "确定删除吗？"
    },
    "disable": {
      "en": "Tắt",
      "zh": "禁用"
    },
    "enable": {
      "en": "Bật",
      "zh": "启用"
    },
    "is_enabled": {
      "en": "Trạng thái bật",
      "zh": "是否启用"
    },
    "itemCount": {
      "en": "Tổng số",
      "zh": "总数"
    },
    "modalTip": {
      "en": "Vui lòng nhập hạn mức gửi thư",
      "zh": "请输入发件额度"
    },
    "modify": {
      "en": "Chỉnh sửa",
      "zh": "修改"
    },
    "ok": {
      "en": "Đồng ý",
      "zh": "确定"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    }
  },
  "views.index.LocalAddress": {
    "loginMethod": {
      "en": "Phương thức đăng nhập",
      "zh": "登录方式"
    },
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "address": {
      "en": "Địa chỉ",
      "zh": "地址"
    },
    "bindAddressSuccess": {
      "en": "Liên kết địa chỉ thành công",
      "zh": "绑定地址成功"
    },
    "changeMailAddress": {
      "en": "Chuyển địa chỉ email",
      "zh": "切换邮箱地址"
    },
    "create_or_bind": {
      "en": "Tạo mới hoặc Liên kết",
      "zh": "创建或绑定"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "tip": {
      "en": "Các địa chỉ này được lưu trong trình duyệt của bạn và có thể bị mất nếu bạn xóa bộ nhớ đệm trình duyệt.",
      "zh": "这些地址存储在您的浏览器中，如果您清除浏览器缓存，可能会丢失。"
    },
    "unbindMailAddress": {
      "en": "Xóa thông tin địa chỉ khỏi trình duyệt",
      "zh": "解绑邮箱地址"
    }
  },
  "views.admin.DatabaseManager": {
    "code_db_version": {
      "en": "Phiên bản DB mã nguồn yêu cầu",
      "zh": "需要的数据库版本"
    },
    "current_db_version": {
      "en": "Phiên bản DB hiện tại",
      "zh": "当前数据库版本"
    },
    "current_database_size": {
      "en": "Dung lượng DB hiện tại",
      "zh": "当前数据库大小"
    },
    "free_plan": {
      "en": "Miễn phí (Free)",
      "zh": "Free"
    },
    "init": {
      "en": "Khởi tạo cơ sở dữ liệu",
      "zh": "初始化数据库"
    },
    "initializationSuccess": {
      "en": "Khởi tạo cơ sở dữ liệu thành công",
      "zh": "数据库初始化成功"
    },
    "migration": {
      "en": "Nâng cấp cơ sở dữ liệu",
      "zh": "升级数据库 Schema"
    },
    "migrationSuccess": {
      "en": "Nâng cấp cơ sở dữ liệu thành công",
      "zh": "数据库升级成功"
    },
    "need_initialization_tip": {
      "en": "Cần khởi tạo cơ sở dữ liệu. Vui lòng bấm nút khởi tạo bên dưới.",
      "zh": "需要初始化数据库，请初始化数据库"
    },
    "need_migration_tip": {
      "en": "Cần nâng cấp cấu trúc cơ sở dữ liệu. Vui lòng bấm nút nâng cấp.",
      "zh": "需要迁移数据库，请迁移数据库"
    },
    "paid_plan": {
      "en": "Workers Trả phí (Paid)",
      "zh": "Workers Paid"
    },
    "plan": {
      "en": "Gói Workers",
      "zh": "Workers 套餐"
    },
    "plan_placeholder": {
      "en": "Chọn gói Cloudflare Workers của bạn",
      "zh": "请选择 Cloudflare Workers 套餐"
    },
    "planSaved": {
      "en": "Đã lưu gói Workers",
      "zh": "Workers 套餐已保存"
    },
    "single_database_limit": {
      "en": "Giới hạn dung lượng cơ sở dữ liệu",
      "zh": "数据库容量上限"
    },
    "storage_description": {
      "en": "So sánh dung lượng cơ sở dữ liệu hiện tại với giới hạn gói của bạn.",
      "zh": "将当前数据库大小与套餐容量上限进行对比"
    },
    "storage_tip": {
      "en": "Mức sử dụng được tính từ dung lượng hiện tại chia cho giới hạn của gói đã chọn.",
      "zh": "使用率按当前数据库大小与所选套餐的数据库容量上限计算。"
    },
    "storage_title": {
      "en": "Dung lượng lưu trữ D1",
      "zh": "D1 存储容量"
    },
    "storage_usage": {
      "en": "Tỷ lệ sử dụng dung lượng",
      "zh": "容量使用率"
    },
    "unavailable": {
      "en": "Không khả dụng",
      "zh": "暂不可用"
    }
  },
  "views.admin.IpBlacklistSettings": {
    "asn_blacklist": {
      "en": "Danh sách chặn tổ chức ASN (Nhà mạng)",
      "zh": "ASN 组织（运营商）黑名单"
    },
    "asn_blacklist_placeholder": {
      "en": "Nhập tên tổ chức ASN (ví dụ: Google, Amazon)",
      "zh": "输入 ASN 组织名称（例如：Google, Amazon）"
    },
    "daily_request_limit": {
      "en": "Giới hạn yêu cầu mỗi ngày",
      "zh": "每日请求次数上限"
    },
    "daily_request_limit_placeholder": {
      "en": "Nhập giới hạn (ví dụ: 1000)",
      "zh": "输入限制次数（例如：1000）"
    },
    "enable_daily_limit": {
      "en": "Bật giới hạn yêu cầu mỗi ngày",
      "zh": "启用每日请求限流"
    },
    "enable_daily_limit_tip": {
      "en": "Giới hạn số lần gọi API của mỗi địa chỉ IP trong một ngày",
      "zh": "限制每个 IP 地址每天的 API 请求次数"
    },
    "enable_ip_blacklist": {
      "en": "Bật danh sách chặn IP",
      "zh": "启用 IP 黑名单"
    },
    "enable_ip_whitelist": {
      "en": "Bật danh sách trắng IP (Chế độ nghiêm ngặt)",
      "zh": "启用 IP 白名单（严格模式）"
    },
    "enable_tip": {
      "en": "Chặn các IP khớp với danh sách đen truy cập vào các API bị giới hạn",
      "zh": "阻止匹配黑名单的 IP 访问限流 API"
    },
    "enable_whitelist_tip": {
      "en": "Chế độ nghiêm ngặt: CHỈ các IP khớp danh sách trắng mới được truy cập API bị giới hạn. Mọi IP khác đều bị từ chối.",
      "zh": "严格模式：仅允许匹配白名单的 IP 访问限流 API，其他所有 IP 将被拒绝"
    },
    "fingerprint_blacklist": {
      "en": "Danh sách chặn dấu vân tay trình duyệt",
      "zh": "浏览器指纹黑名单"
    },
    "fingerprint_blacklist_placeholder": {
      "en": "Nhập ID dấu vân tay (ví dụ: a1b2c3d4e5f6g7h8)",
      "zh": "输入指纹 ID（例如：a1b2c3d4e5f6g7h8）"
    },
    "ip_blacklist": {
      "en": "Mẫu khớp danh sách chặn IP",
      "zh": "IP 黑名单匹配模式"
    },
    "ip_blacklist_placeholder": {
      "en": "Nhập mẫu (ví dụ: 192.168.1 hoặc ^10\\.0\\.0\\.5$)",
      "zh": "输入匹配模式（例如：192.168.1 或 ^10\\.0\\.0\\.5$）"
    },
    "ip_whitelist": {
      "en": "Mẫu khớp danh sách trắng IP",
      "zh": "IP 白名单匹配模式"
    },
    "ip_whitelist_placeholder": {
      "en": "IP chính xác (ví dụ: 1.2.3.4) hoặc regex neo đầu cuối (ví dụ: ^192\\.168\\.1\\.\\d+$)",
      "zh": "精确 IP(如 1.2.3.4)或锚定正则(如 ^192\\.168\\.1\\.\\d+$)"
    },
    "manualInputPrompt": {
      "en": "Nhập mẫu và nhấn Enter để thêm",
      "zh": "输入匹配模式后按回车键添加"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Lưu thành công",
      "zh": "保存成功"
    },
    "tip_asn": {
      "en": "Tổ chức ASN: Chặn theo nhà cung cấp mạng/ISP. Hỗ trợ khớp văn bản không phân biệt hoa thường hoặc regex.",
      "zh": "ASN 组织：根据运营商/ISP 拉黑。支持不区分大小写的文本匹配或正则表达式。"
    },
    "tip_daily_limit": {
      "en": "Giới hạn ngày: Giới hạn số lần yêu cầu tối đa của mỗi IP mỗi ngày (1-1000000).",
      "zh": "每日限流：限制单个 IP 地址每天最多请求次数（1-1000000）。"
    },
    "tip_fingerprint": {
      "en": "Dấu vân tay trình duyệt: Chặn theo mã nhận diện trình duyệt. Hỗ trợ khớp chính xác hoặc mẫu regex.",
      "zh": "浏览器指纹：根据浏览器指纹拉黑。支持完全匹配或正则表达式。"
    },
    "tip_ip": {
      "en": "Danh sách chặn IP: Hỗ trợ khớp văn bản (ví dụ: \"192.168.1\") hoặc regex (ví dụ: \"^10\\.0\\.0\\.5$\").",
      "zh": "IP 黑名单：支持文本匹配（如 \"192.168.1\"）或正则表达式（如 \"^10\\.0\\.0\\.5$\"）。"
    },
    "tip_scope": {
      "en": "Phạm vi áp dụng: Tạo địa chỉ, Gửi thư, API gửi thư ngoài, Đăng ký người dùng, Mã xác minh",
      "zh": "作用范围：创建邮箱地址、发送邮件、外部发送邮件 API、用户注册、验证码验证"
    },
    "tip_whitelist": {
      "en": "Danh sách trắng IP: Danh sách cho phép nghiêm ngặt — mục văn bản phải khớp CHÍNH XÁC từng IP. Dùng regex (^...$) cho dải IP. IP thuộc danh sách trắng sẽ bỏ qua kiểm tra danh sách đen.",
      "zh": "IP 白名单: 严格放行名单——纯文本必须是精确 IP(不支持子串匹配), 批量放行请用锚定正则 ^...$. 命中白名单的 IP 将跳过黑名单检查."
    },
    "title": {
      "en": "Cài đặt danh sách chặn IP",
      "zh": "IP 黑名单设置"
    },
    "whitelist_empty_warning": {
      "en": "Danh sách trắng IP đang bật nhưng danh sách trống. Máy chủ sẽ bỏ qua tùy chọn này để tránh tự khóa truy cập. Vui lòng thêm ít nhất một mục trước khi bật.",
      "zh": "IP 白名单已启用但列表为空，服务端将忽略该开关以防止锁死。请先添加至少一条白名单条目再启用。"
    }
  },
  "views.admin.UserAddressManagement": {
    "mail_count": {
      "en": "Số thư",
      "zh": "邮件数量"
    },
    "emailAddress": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "send_count": {
      "en": "Số thư gửi",
      "zh": "发送数量"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    }
  },
  "views.admin.UserManagement": {
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "address_count": {
      "en": "Số hộp thư",
      "zh": "邮箱数量"
    },
    "changeRole": {
      "en": "Đổi vai trò",
      "zh": "更改角色"
    },
    "createUser": {
      "en": "Tạo người dùng",
      "zh": "创建用户"
    },
    "created_at": {
      "en": "Thời gian tạo",
      "zh": "创建时间"
    },
    "delete": {
      "en": "Xóa",
      "zh": "删除"
    },
    "deleteUser": {
      "en": "Xóa người dùng",
      "zh": "删除用户"
    },
    "deleteUserTip": {
      "en": "Bạn có chắc chắn muốn xóa người dùng này không?",
      "zh": "确定要删除此用户吗？"
    },
    "domains": {
      "en": "Tên miền",
      "zh": "域名"
    },
    "email": {
      "en": "Email tài khoản",
      "zh": "用户邮箱"
    },
    "itemCount": {
      "en": "Tổng số",
      "zh": "总数"
    },
    "password": {
      "en": "Mật khẩu",
      "zh": "密码"
    },
    "pleaseInput": {
      "en": "Vui lòng nhập đầy đủ thông tin",
      "zh": "请输入完整信息"
    },
    "prefix": {
      "en": "Tiền tố",
      "zh": "前缀"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    },
    "resetPassword": {
      "en": "Đặt lại mật khẩu",
      "zh": "重置密码"
    },
    "role": {
      "en": "Vai trò",
      "zh": "角色"
    },
    "roleDonotExist": {
      "en": "Vai trò hiện tại không tồn tại",
      "zh": "当前角色不存在"
    },
    "success": {
      "en": "Thành công",
      "zh": "成功"
    },
    "userAddressManagement": {
      "en": "Quản lý hộp thư",
      "zh": "邮箱管理"
    },
    "user_email": {
      "en": "Email người dùng",
      "zh": "用户邮箱"
    }
  },
  "views.admin.Telegram": {
    "enable": {
      "en": "Bật",
      "zh": "启用"
    },
    "enableGlobalMailPush": {
      "en": "Bật đẩy thông báo thư toàn cục (Nhập thủ công Chat ID Telegram)",
      "zh": "启用全局邮件推送(手动输入邮箱管理员的 telegram Chat ID, 回车增加)"
    },
    "enableTelegramAllowList": {
      "en": "Bật danh sách trắng Telegram (Nhập thủ công Chat ID)",
      "zh": "启用 Telegram 白名单(手动输入 Chat ID, 回车增加)"
    },
    "globalMailPushList": {
      "en": "Danh sách Chat ID nhận thông báo thư toàn cục",
      "zh": "全局邮件推送 Chat ID 列表"
    },
    "globalMailPushListTip": {
      "en": "Hỗ trợ chat_id của trò chuyện cá nhân/nhóm/kênh. Hãy nhắn một tin cho bot của bạn rồi truy cập liên kết sau để xem chat_id: https://api.telegram.org/bot<Thay bằng BOT TOKEN của bạn>/getUpdates",
      "zh": "支持对话/群组/频道的 Chat ID, 您可以发送一条消息给您的机器人，然后访问此链接来查看 chat_id, https://api.telegram.org/bot<这里替换成您的 BOT TOKEN>/getUpdates"
    },
    "init": {
      "en": "Khởi tạo",
      "zh": "初始化"
    },
    "manualInputPrompt": {
      "en": "Nhập và nhấn Enter để thêm",
      "zh": "输入后按回车键添加"
    },
    "miniAppUrl": {
      "en": "URL ứng dụng nhỏ Telegram (Mini App)",
      "zh": "电报小程序 URL(请输入你部署的电报小程序网页地址)"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "status": {
      "en": "Kiểm tra trạng thái",
      "zh": "查看状态"
    },
    "successTip": {
      "en": "Thành công",
      "zh": "成功"
    },
    "telegramAllowList": {
      "en": "Danh sách trắng Telegram (Nhập thủ công Chat ID Telegram)",
      "zh": "Telegram 白名单(手动输入 Chat ID, 回车增加)"
    }
  },
  "views.admin.BatchExportModal": {
    "title": {
      "en": "Xuất liên kết đăng nhập",
      "zh": "导出登录链接"
    },
    "spreadsheet": {
      "en": "CSV tương thích bảng tính (Excel, Google Sheets)",
      "zh": "电子表格安全 CSV（Excel、Google 表格）"
    },
    "spreadsheetTip": {
      "en": "Các ô bắt đầu bằng =, +, -, {'@'}, tab hoặc xuống dòng sẽ được thêm dấu ' phía trước để phần mềm bảng tính giữ nguyên định dạng văn bản. Chương trình đọc tệp này sẽ thấy dấu ' là một phần của giá trị.",
      "zh": "以 =、+、-、{'@'}、制表符或回车开头的单元格会加上前导 '，使表格软件将其作为文本显示。程序读取此文件时，' 会成为值的一部分。"
    },
    "raw": {
      "en": "CSV nguyên bản (dùng cho script và phần mềm)",
      "zh": "无损 CSV（脚本和程序）"
    },
    "rawTip": {
      "en": "Tệp CSV chuẩn giữ nguyên địa chỉ gốc và liên kết đăng nhập. Không mở bằng phần mềm bảng tính nếu có địa chỉ bắt đầu bằng =, +, - hoặc {'@'}.",
      "zh": "标准 CSV，原样保留地址和登录链接。如果地址以 =、+、- 或 {'@'} 开头，请勿用表格软件打开。"
    },
    "download": {
      "en": "Tải tệp CSV",
      "zh": "下载 CSV"
    },
    "close": {
      "en": "Đóng",
      "zh": "关闭"
    }
  },
  "views.admin.BatchCreate": {
    "randomNameTip": { "en": "Tên hộp thư sẽ được tạo ngẫu nhiên.", "zh": "邮箱名称将随机生成。" },
    "batchCount": {
      "en": "Số lượng tạo hàng loạt (1–100)",
      "zh": "批量数量（1–100）"
    },
    "createBatch": {
      "en": "Tạo hàng loạt",
      "zh": "批量创建"
    },
    "batchValidation": {
      "en": "Chọn tên miền và nhập số lượng nguyên từ 1 đến 100. Tên miền phụ tùy chỉnh không được để trống.",
      "zh": "请选择域名并输入 1–100 的整数数量，自定义子域名不能为空。"
    },
    "batchNameError": {
      "en": "Quy tắc chuẩn hóa địa chỉ đã cấu hình không thể tạo tên ngẫu nhiên hợp lệ.",
      "zh": "配置的地址规范化规则无法生成有效的随机名称。"
    },
    "batchProgress": {
      "en": "Đã hoàn thành: {completed} / {requested}",
      "zh": "已完成：{completed} / {requested}"
    },
    "batchStopped": {
      "en": "Đã dừng tạo hàng loạt. Các yêu cầu bị ngắt giữa chừng có thể đã tạo hộp thư nhưng chưa rõ kết quả. Bạn vẫn có thể xuất các mục đã thành công.",
      "zh": "批量创建已停止。中断的请求可能已创建邮箱，结果未知。仍可导出已确认成功的记录。"
    },
    "exportCsv": {
      "en": "Xuất CSV",
      "zh": "导出 CSV"
    },
    "clearResults": {
      "en": "Xóa kết quả",
      "zh": "清空结果"
    },
    "batchTotal": {
      "en": "Kết quả đã lưu: {count}",
      "zh": "已保存结果：{count}"
    },
    "batchSecurity": {
      "en": "Bất kỳ ai giữ các liên kết này đều có thể truy cập hộp thư. Chế độ triển khai riêng tư vẫn yêu cầu mật khẩu truy cập trang. Kết quả chỉ lưu tạm trong bộ nhớ cho đến khi bạn rời trang này hoặc xóa đi.",
      "zh": "任何持有这些链接的人都可访问邮箱。私有部署仍需要站点访问凭据。结果仅保存在内存中，离开此页面或清空后即消失。"
    },
  },
  "views.admin.CreateAccount": {
    "expiresAt": {
      "en": "Thời hạn hết hạn (Tùy chọn)",
      "zh": "过期时间（可选）"
    },
    "neverExpires": {
      "en": "Không bao giờ hết hạn",
      "zh": "永不过期"
    },
    "expiry1h": {
      "en": "1 giờ",
      "zh": "1 小时"
    },
    "expiry24h": {
      "en": "24 giờ",
      "zh": "24 小时"
    },
    "expiry3d": {
      "en": "3 ngày",
      "zh": "3 天"
    },
    "expiry7d": {
      "en": "1 tuần",
      "zh": "1 周"
    },
    "expiry30d": {
      "en": "30 ngày",
      "zh": "30 天"
    },
    "expiryCustom": {
      "en": "Ngày giờ tùy chỉnh (YYYY-MM-DD HH:mm:ss)",
      "zh": "自定义日期时间 (YYYY-MM-DD HH:mm:ss)"
    },
    "selectExpiryDateTime": {
      "en": "YYYY-MM-DD HH:mm:ss",
      "zh": "YYYY-MM-DD HH:mm:ss"
    },
    "invalidExpiryDateTime": {
      "en": "Vui lòng chọn thời điểm hết hạn hợp lệ trong tương lai",
      "zh": "请选择将来的有效过期日期时间"
    },
    "creationMode": { "en": "Chế độ tạo", "zh": "创建方式" },
    "singleMode": { "en": "Tạo đơn lẻ", "zh": "单个创建" },
    "batchMode": { "en": "Tạo hàng loạt", "zh": "批量创建" },
    "domain": { "en": "Tên miền", "zh": "域名" },
    "address": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "addressCredential": {
      "en": "Mã truy cập địa chỉ email",
      "zh": "邮箱地址凭证"
    },
    "addressCredentialTip": {
      "en": "Vui lòng sao chép Mã truy cập địa chỉ email để dùng đăng nhập vào hộp thư.",
      "zh": "请复制邮箱地址凭证，你可以使用它登录你的邮箱。"
    },
    "addressPassword": {
      "en": "Mật khẩu hộp thư",
      "zh": "邮箱密码"
    },
    "createEmailAddress": {
      "en": "Tạo địa chỉ email",
      "zh": "创建邮箱"
    },
    "enableCustomSubdomain": {
      "en": "Dùng tên miền phụ tùy chỉnh",
      "zh": "使用自定义子域名"
    },
    "enablePrefix": {
      "en": "Bật tiền tố",
      "zh": "是否启用前缀"
    },
    "enableRandomSubdomain": {
      "en": "Dùng tên miền phụ ngẫu nhiên",
      "zh": "启用随机子域名"
    },
    "fillInAllFields": {
      "en": "Vui lòng điền đầy đủ các trường",
      "zh": "请填写完整信息"
    },
    "generateName": {
      "en": "Tạo tên ngẫu nhiên",
      "zh": "生成随机名字"
    },
    "linkWithAddressCredential": {
      "en": "Liên kết mở trực tiếp hộp thư",
      "zh": "打开即可自动登录邮箱的链接"
    },
    "normalSubdomain": {
      "en": "Tên miền thường",
      "zh": "普通域名"
    },
    "randomSubdomainTip": {
      "en": "Khi bật, địa chỉ được tạo sẽ dùng tên miền phụ ngẫu nhiên. Khuyên dùng chỉ để nhận thư. Cần cấu hình bản ghi MX ký tự đại diện trên tên miền gốc — xem tài liệu tên miền phụ ngẫu nhiên.",
      "zh": "启用后，创建出来的地址会自动挂在随机子域名下，建议仅用于收件。需要在基础域名 DNS 中配置通配 MX 记录，详见随机子域名文档。"
    },
    "successTip": {
      "en": "Tạo thành công",
      "zh": "创建成功"
    }
  },
  "views.admin.UserSettings": {
    "emailCheckRegex": {
      "en": "Regex kiểm tra email (ví dụ ^[^.]+{'@'}.+$ để cấm dấu chấm trước {'@'})",
      "zh": "邮箱正则校验 (例如 ^[^.]+{'@'}.+$ 禁止{'@'}前面有.)"
    },
    "enable": {
      "en": "Bật",
      "zh": "启用"
    },
    "enableEmailCheckRegex": {
      "en": "Bật kiểm tra Regex email",
      "zh": "启用邮箱正则校验"
    },
    "enableMailAllowList": {
      "en": "Bật danh sách trắng địa chỉ email (Có thể nhập thủ công)",
      "zh": "启用邮件地址白名单(可手动输入, 回车增加)"
    },
    "enableMailVerify": {
      "en": "Bật xác minh qua email (Địa chỉ gửi phải nằm trong hệ thống, có số dư và gửi thư bình thường)",
      "zh": "启用邮件验证(发送地址必须是系统中能有余额且能正常发送邮件的地址)"
    },
    "enableUserRegister": {
      "en": "Cho phép người dùng đăng ký",
      "zh": "允许用户注册"
    },
    "mailAllowList": {
      "en": "Danh sách trắng địa chỉ email",
      "zh": "邮件地址白名单"
    },
    "manualInputPrompt": {
      "en": "Nhập và nhấn Enter để thêm",
      "zh": "输入后按回车键添加"
    },
    "maxAddressCount": {
      "en": "Số lượng địa chỉ email tối đa được liên kết (0 = Không giới hạn)",
      "zh": "可绑定最大邮箱地址数量（0 为不限制）"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Lưu thành công",
      "zh": "保存成功"
    },
    "verifyMailSender": {
      "en": "Địa chỉ gửi thư xác minh",
      "zh": "验证邮件发送地址"
    }
  },
  "views.admin.RoleAddressConfig": {
    "maxAddressCount": {
      "en": "Số địa chỉ tối đa (0 = Không giới hạn)",
      "zh": "最大地址数量（0 为不限制）"
    },
    "noRolesAvailable": {
      "en": "Không có vai trò nào trong cấu hình hệ thống",
      "zh": "系统配置中没有可用的角色"
    },
    "notConfigured": {
      "en": "Chưa cấu hình (Dùng cài đặt chung)",
      "zh": "未配置（使用全局设置）"
    },
    "role": {
      "en": "Vai trò",
      "zh": "角色"
    },
    "roleConfigDesc": {
      "en": "Cấu hình số lượng địa chỉ tối đa cho từng vai trò người dùng. Giới hạn theo vai trò được ưu tiên hơn cài đặt chung. Đặt 0 để không giới hạn.",
      "zh": "为每个用户角色配置最大地址数量。角色配置优先于全局设置。设置为 0 表示不限制。"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Thành công",
      "zh": "成功"
    }
  },
  "views.common.Appearance": {
    "autoLoadRemoteImages": {
      "en": "Tự động tải hình ảnh bên ngoài trong nội dung thư",
      "zh": "自动加载邮件正文中的外部图片"
    },
    "autoRefreshInterval": {
      "en": "Chu kỳ tự động làm mới (Giây)",
      "zh": "自动刷新间隔(秒)"
    },
    "bottom": {
      "en": "Dưới cùng",
      "zh": "底部"
    },
    "globalTabplacement": {
      "en": "Vị trí thanh thẻ điều hướng",
      "zh": "全局选项卡位置"
    },
    "left": {
      "en": "Bên trái",
      "zh": "左侧"
    },
    "mailboxSplitSize": {
      "en": "Độ rộng danh sách bên trái ở chế độ chia đôi cột",
      "zh": "邮箱双栏视图左侧列表宽度占比"
    },
    "mailListView": {
      "en": "Hiển thị danh sách hộp thư toàn chiều rộng",
      "zh": "邮箱全宽列表视图"
    },
    "mailListPreviewLineClamp": {
      "en": "Số dòng xem trước nội dung",
      "zh": "正文预览行数"
    },
    "off": {
      "en": "Tắt",
      "zh": "关闭"
    },
    "preferShowTextMail": {
      "en": "Mặc định hiển thị thư dạng văn bản thuần",
      "zh": "默认以文本显示邮件"
    },
    "right": {
      "en": "Bên phải",
      "zh": "右侧"
    },
    "top": {
      "en": "Trên cùng",
      "zh": "顶部"
    },
    "useIframeShowMail": {
      "en": "Dùng iframe để hiển thị thư HTML",
      "zh": "使用iframe显示HTML邮件"
    },
    "useSideMargin": {
      "en": "Bật lề hai bên trái và phải của trang",
      "zh": "开启页面左右两侧侧边距"
    },
    "useSimpleIndex": {
      "en": "Sử dụng trang chủ tối giản",
      "zh": "使用极简主页"
    },
    "useUTCDate": {
      "en": "Sử dụng múi giờ UTC",
      "zh": "使用 UTC 时间"
    }
  },
  "views.admin.AccountSettings": {
    "actions": {
      "en": "Thao tác",
      "zh": "操作"
    },
    "add": {
      "en": "Thêm",
      "zh": "添加"
    },
    "address_block_list": {
      "en": "Từ khóa chặn tên địa chỉ với người dùng (Quản trị viên có thể bỏ qua)",
      "zh": "邮件地址屏蔽关键词(管理员可跳过检查)"
    },
    "address_block_list_placeholder": {
      "en": "Vui lòng nhập từ khóa bạn muốn chặn",
      "zh": "请输入您想要屏蔽的关键词"
    },
    "block_receive_unknow_address_email": {
      "en": "Chặn nhận thư gửi tới địa chỉ không tồn tại",
      "zh": "禁止接收未知地址邮件"
    },
    "cancel": {
      "en": "Hủy",
      "zh": "取消"
    },
    "config": {
      "en": "Cấu hình",
      "zh": "配置"
    },
    "create_address_subdomain_match": {
      "en": "Cho phép khớp hậu tố tên miền phụ khi tạo địa chỉ",
      "zh": "创建邮箱时允许子域名后缀匹配"
    },
    "create_address_subdomain_match_env_locked": {
      "en": "Biến môi trường Worker ENABLE_CREATE_ADDRESS_SUBDOMAIN_MATCH hiện là false. Bạn vẫn có thể lưu công tắc này nhưng sẽ chưa có hiệu lực cho đến khi biến môi trường được bật hoặc gỡ bỏ.",
      "zh": "当前 Worker 环境变量 ENABLE_CREATE_ADDRESS_SUBDOMAIN_MATCH 为 false。后台开关仍可保存，但在 env 打开或移除前不会生效。"
    },
    "create_address_subdomain_match_follow_env": {
      "en": "Theo biến môi trường",
      "zh": "跟随环境变量"
    },
    "create_address_subdomain_match_follow_env_note": {
      "en": "Chọn \"Theo biến môi trường\" sẽ xóa thiết lập ghi đè của quản trị viên và quay về trạng thái chưa đặt. Kết quả áp dụng vẫn phụ thuộc biến môi trường Worker và quy tắc ưu tiên.",
      "zh": "选择“跟随环境变量”会清空后台覆盖，恢复为未设置状态；最终是否开启仍由 Worker env 和优先级规则决定。"
    },
    "create_address_subdomain_match_force_disable": {
      "en": "Bắt buộc tắt",
      "zh": "强制关闭"
    },
    "create_address_subdomain_match_force_enable": {
      "en": "Bắt buộc bật",
      "zh": "强制开启"
    },
    "create_address_subdomain_match_note": {
      "en": "RANDOM_SUBDOMAIN_DOMAINS đã cho phép tạo tên miền phụ ngẫu nhiên hoặc thủ công cho các tên miền gốc liệt kê. Công tắc này cho phép API chỉ định thêm tên miền phụ dưới các tên miền gốc hợp lệ khác.",
      "zh": "RANDOM_SUBDOMAIN_DOMAINS 已允许在所列基础域名下随机生成或手动输入子域名；此开关额外允许 API 在其他已授权基础域名下指定子域名。"
    },
    "create_address_subdomain_match_tip": {
      "en": "Chỉ ảnh hưởng việc kiểm tra tên miền của /api/new_address và /admin/new_address. Ví dụ: khi bật, foo.example.com có thể khớp tên miền gốc example.com.",
      "zh": "仅影响 /api/new_address 和 /admin/new_address 的域名校验。例如开启后，foo.example.com 可以匹配已配置的基础域名 example.com。"
    },
    "delete_original": {
      "en": "Xóa thư gốc sau khi chuyển tiếp",
      "zh": "转发成功后删除原邮件"
    },
    "delete_rule": {
      "en": "Xóa",
      "zh": "删除"
    },
    "delete_rule_confirm": {
      "en": "Bạn có chắc chắn muốn xóa quy tắc này không?",
      "zh": "确定要删除这条规则吗？"
    },
    "delete_success": {
      "en": "Xóa thành công",
      "zh": "删除成功"
    },
    "domain_list": {
      "en": "Danh sách tên miền (Tùy chọn)",
      "zh": "域名列表（可选）"
    },
    "email_forwarding_config": {
      "en": "Cấu hình chuyển tiếp email",
      "zh": "邮件转发配置"
    },
    "forward_address": {
      "en": "Địa chỉ chuyển tiếp",
      "zh": "转发地址"
    },
    "forward_address_required": {
      "en": "Địa chỉ chuyển tiếp không được để trống",
      "zh": "转发地址不能为空"
    },
    "forward_placeholder": {
      "en": "forward@example.com",
      "zh": "forward@example.com"
    },
    "forwarding_rule_warning": {
      "en": "Mỗi quy tắc chạy độc lập. Địa chỉ nhận chuyển tiếp cần phải là địa chỉ đã được xác minh.",
      "zh": "每条规则独立运行，转发地址需要为已验证的地址。"
    },
    "fromBlockList": {
      "en": "Từ khóa chặn địa chỉ người gửi khi nhận thư",
      "zh": "接收邮件地址屏蔽关键词"
    },
    "manualInputPrompt": {
      "en": "Nhập và nhấn Enter để thêm",
      "zh": "输入后按回车键添加"
    },
    "match_all": {
      "en": "Tất cả",
      "zh": "全部"
    },
    "match_any": {
      "en": "Bất kỳ",
      "zh": "任一"
    },
    "noLimitSendAddressList": {
      "en": "Danh sách địa chỉ gửi không giới hạn số dư",
      "zh": "无余额限制发送地址列表"
    },
    "regex_invalid": {
      "en": "Mẫu biểu thức chính quy không hợp lệ",
      "zh": "无效的正则表达式"
    },
    "regex_too_long": {
      "en": "Biểu thức chính quy quá dài (tối đa 200 ký tự)",
      "zh": "正则表达式过长（最大200字符）"
    },
    "rule_index": {
      "en": "Quy tắc",
      "zh": "规则"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "select_domain": {
      "en": "Chọn tên miền",
      "zh": "选择域名"
    },
    "send_address_block_list": {
      "en": "Từ khóa chặn địa chỉ khi gửi thư",
      "zh": "发送邮件地址屏蔽关键词"
    },
    "send_mail_daily_limit": {
      "en": "Giới hạn ngày",
      "zh": "每日额度"
    },
    "send_mail_daily_limit_invalid": {
      "en": "Giới hạn ngày phải là số nguyên lớn hơn hoặc bằng -1",
      "zh": "每日额度必须是大于等于 -1 的整数"
    },
    "send_mail_limit": {
      "en": "Hạn mức gửi thư",
      "zh": "发信额度"
    },
    "send_mail_limit_tip": {
      "en": "Áp dụng cho mọi kênh gửi thư. Nhập -1 để không giới hạn và 0 để cấm gửi.",
      "zh": "对全部发信渠道生效。-1 表示无限，0 表示禁止发送。"
    },
    "send_mail_monthly_limit": {
      "en": "Giới hạn tháng",
      "zh": "每月额度"
    },
    "send_mail_monthly_limit_invalid": {
      "en": "Giới hạn tháng phải là số nguyên lớn hơn hoặc bằng -1",
      "zh": "每月额度必须是大于等于 -1 的整数"
    },
    "source_match_mode": {
      "en": "Chế độ khớp",
      "zh": "匹配模式"
    },
    "source_patterns": {
      "en": "Regex địa chỉ nguồn (Tùy chọn)",
      "zh": "来源地址正则（可选）"
    },
    "source_patterns_placeholder": {
      "en": "ví dụ: gmail.com",
      "zh": "例如: gmail.com"
    },
    "recipient_patterns": {
      "en": "Regex địa chỉ người nhận (Tùy chọn)",
      "zh": "收件人地址正则（可选）"
    },
    "recipient_patterns_placeholder": {
      "en": "ví dụ: admin",
      "zh": "例如: admin"
    },
    "source_patterns_tip": {
      "en": "Các bộ lọc tên miền, regex người gửi và regex người nhận phải cùng khớp. Bộ lọc để trống sẽ được bỏ qua. Regex không phân biệt hoa thường và khớp trên toàn bộ địa chỉ phong bì thư.",
      "zh": "域名、来源正则和收件人正则需同时满足，留空则跳过该条件。正则不区分大小写，匹配完整的信封地址，而非邮件头。"
    },
    "successTip": {
      "en": "Lưu thành công",
      "zh": "保存成功"
    },
    "tip": {
      "en": "Bạn có thể nhập thủ công vào các ô chọn nhiều bên dưới và nhấn Enter",
      "zh": "您可以手动输入以下多选输入框, 回车增加"
    },
    "verified_address_list": {
      "en": "Danh sách địa chỉ đã xác minh (Có thể gửi thư qua API nội bộ CF)",
      "zh": "已验证地址列表(可通过 cf 内部 api 发送邮件)"
    }
  },
  "views.admin.Mails": {
    "addressQueryTip": {
      "en": "Để trống để tìm tất cả địa chỉ",
      "zh": "留空查询所有地址"
    },
    "query": {
      "en": "Tìm kiếm",
      "zh": "查询"
    }
  },
  "views.admin.Maintenance": {
    "expiredAddressLabel": {
      "en": "Dọn dẹp các địa chỉ đã hết hạn",
      "zh": "清理已过期的邮箱地址"
    },
    "addCustomSql": {
      "en": "Thêm câu lệnh SQL tùy chỉnh",
      "zh": "添加自定义 SQL"
    },
    "addressCreateLabel": {
      "en": "Dọn dẹp địa chỉ được tạo trước n ngày",
      "zh": "清理 n 天前创建的地址"
    },
    "autoCleanup": {
      "en": "Tự động dọn dẹp",
      "zh": "自动清理"
    },
    "basicCleanup": {
      "en": "Dọn dẹp cơ bản",
      "zh": "基础清理"
    },
    "cleanupNow": {
      "en": "Dọn dẹp ngay",
      "zh": "立即清理"
    },
    "cleanupSuccess": {
      "en": "Dọn dẹp thành công",
      "zh": "清理成功"
    },
    "cronTip": {
      "en": "Bật dọn dẹp định kỳ cần cấu hình [crons] trong worker, vui lòng xem tài liệu; đặt 0 ngày nghĩa là xóa toàn bộ",
      "zh": "启用定时清理, 需在 worker 配置 [crons] 参数, 请参考文档, 配置为 0 天表示全部清空"
    },
    "customSqlCleanup": {
      "en": "Dọn dẹp bằng SQL tùy chỉnh",
      "zh": "自定义 SQL 清理"
    },
    "customSqlTip": {
      "en": "Thêm các câu lệnh DELETE SQL tùy chỉnh để dọn dẹp theo lịch. Mỗi mục chỉ cho phép một câu lệnh DELETE duy nhất.",
      "zh": "添加自定义 DELETE SQL 语句进行定时清理。每条记录仅允许单条 DELETE 语句。"
    },
    "deleteCustomSql": {
      "en": "Xóa",
      "zh": "删除"
    },
    "emptyAddressLabel": {
      "en": "Dọn dẹp địa chỉ không có thư trước n ngày",
      "zh": "清理 n 天前空邮件的邮箱地址"
    },
    "inactiveAddressLabel": {
      "en": "Dọn dẹp địa chỉ không hoạt động trước n ngày",
      "zh": "清理 n 天前的未活跃地址"
    },
    "mailBoxLabel": {
      "en": "Dọn dẹp hộp thư đến trước n ngày",
      "zh": "清理 n 天前的收件箱"
    },
    "mailUnknowLabel": {
      "en": "Dọn dẹp thư không rõ người nhận trước n ngày",
      "zh": "清理 n 天前的无收件人邮件"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "saveSuccess": {
      "en": "Lưu thành công",
      "zh": "保存成功"
    },
    "sendBoxLabel": {
      "en": "Dọn dẹp hộp thư đi trước n ngày",
      "zh": "清理 n 天前的发件箱"
    },
    "sqlName": {
      "en": "Tên",
      "zh": "名称"
    },
    "sqlNamePlaceholder": {
      "en": "ví dụ: Xóa nhật ký cũ",
      "zh": "例如: 清理旧日志"
    },
    "sqlPlaceholder": {
      "en": "ví dụ: DELETE FROM raw_mails WHERE source GLOB '*{'@'}example.com' AND created_at < datetime('now', '-3 day')",
      "zh": "例如: DELETE FROM raw_mails WHERE source GLOB '*{'@'}example.com' AND created_at < datetime('now', '-3 day')"
    },
    "sqlStatement": {
      "en": "Câu lệnh SQL (chỉ dùng DELETE)",
      "zh": "SQL 语句 (仅限 DELETE)"
    },
    "tip": {
      "en": "Vui lòng nhập số ngày",
      "zh": "请输入天数"
    },
    "unboundAddressLabel": {
      "en": "Dọn dẹp địa chỉ chưa liên kết người dùng trước n ngày",
      "zh": "清理 n 天前的未绑定用户地址"
    }
  },
  "views.common.Login": {
    "expiresAt": {
      "en": "Thời hạn hết hạn (Tùy chọn)",
      "zh": "过期时间（可选）"
    },
    "neverExpires": {
      "en": "Không bao giờ hết hạn",
      "zh": "永不过期"
    },
    "expiry1h": {
      "en": "1 giờ",
      "zh": "1 小时"
    },
    "expiry24h": {
      "en": "24 giờ",
      "zh": "24 小时"
    },
    "expiry3d": {
      "en": "3 ngày",
      "zh": "3 天"
    },
    "expiry7d": {
      "en": "1 tuần",
      "zh": "1 周"
    },
    "expiry30d": {
      "en": "30 ngày",
      "zh": "30 天"
    },
    "expiryCustom": {
      "en": "Ngày giờ tùy chỉnh (YYYY-MM-DD HH:mm:ss)",
      "zh": "自定义日期时间 (YYYY-MM-DD HH:mm:ss)"
    },
    "selectExpiryDateTime": {
      "en": "YYYY-MM-DD HH:mm:ss",
      "zh": "YYYY-MM-DD HH:mm:ss"
    },
    "invalidExpiryDateTime": {
      "en": "Vui lòng chọn thời điểm hết hạn hợp lệ trong tương lai",
      "zh": "请选择将来的有效过期日期时间"
    },
    "autoGeneratedName": {
      "en": "Tên tạo tự động",
      "zh": "自动生成名称"
    },
    "bindUserAddressError": {
      "en": "Lỗi khi liên kết địa chỉ email với người dùng",
      "zh": "绑定邮箱地址到用户时错误"
    },
    "bindUserInfo": {
      "en": "Đã đăng nhập tài khoản; việc đăng nhập hộp thư chưa liên kết hoặc tạo địa chỉ mới sẽ tự động gắn vào tài khoản hiện tại",
      "zh": "已登录用户, 登录未绑定邮箱或创建新邮箱地址将绑定到当前用户"
    },
    "credential": {
      "en": "Mã truy cập địa chỉ email",
      "zh": "邮箱地址凭据"
    },
    "credentialInput": {
      "en": "Vui lòng nhập Mã truy cập địa chỉ email",
      "zh": "请输入邮箱地址凭据"
    },
    "credentialLogin": {
      "en": "Đăng nhập bằng mã truy cập",
      "zh": "凭据登录"
    },
    "email": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "emailPasswordRequired": {
      "en": "Địa chỉ email và mật khẩu hộp thư không được để trống",
      "zh": "邮箱地址和邮箱密码不能为空"
    },
    "enableRandomSubdomain": {
      "en": "Dùng tên miền phụ ngẫu nhiên",
      "zh": "启用随机子域名"
    },
    "enableCustomSubdomain": {
      "en": "Dùng tên miền phụ tùy chỉnh",
      "zh": "使用自定义子域名"
    },
    "generateName": {
      "en": "Tạo tên ngẫu nhiên",
      "zh": "生成随机名字"
    },
    "getNewEmail": {
      "en": "Tạo địa chỉ email",
      "zh": "创建邮箱"
    },
    "useRedeemCode": {
      "en": "Dùng mã quy đổi",
      "zh": "使用兑换码"
    },
    "redeemEntryTip": {
      "en": "Sử dụng mã quy đổi để mở khóa quyền nâng cao.",
      "zh": "使用兑换码可解锁高级权限"
    },
    "normalSubdomain": {
      "en": "Tên miền thường",
      "zh": "普通域名"
    },
    "getNewEmailTip1": {
      "en": "Vui lòng nhập tên email bạn muốn dùng, chỉ cho phép: ",
      "zh": "请输入你想要使用的邮箱地址, 只允许: "
    },
    "getNewEmailTip2": {
      "en": "Để trống hệ thống sẽ tự tạo một địa chỉ email ngẫu nhiên.",
      "zh": "留空将会生成一个随机的邮箱地址。"
    },
    "getNewEmailTip3": {
      "en": "Bạn có thể chọn tên miền từ danh sách thả xuống.",
      "zh": "你可以从下拉列表中选择一个域名。"
    },
    "help": {
      "en": "Trợ giúp",
      "zh": "帮助"
    },
    "login": {
      "en": "Đăng nhập hộp thư",
      "zh": "登录邮箱"
    },
    "loginAndBind": {
      "en": "Đăng nhập và Liên kết",
      "zh": "登录并绑定"
    },
    "ok": {
      "en": "Đồng ý",
      "zh": "确定"
    },
    "password": {
      "en": "Mật khẩu hộp thư",
      "zh": "邮箱密码"
    },
    "passwordLogin": {
      "en": "Đăng nhập bằng mật khẩu",
      "zh": "密码登录"
    },
    "pleaseGetNewEmail": {
      "en": "Vui lòng đăng nhập hoặc bấm nút \"Tạo địa chỉ email\" để lấy địa chỉ email mới",
      "zh": "请\"登录\"或点击 \"注册新邮箱\" 按钮来获取一个新的邮箱地址"
    },
    "randomSubdomainTip": {
      "en": "Khi bật, địa chỉ được tạo sẽ dùng tên miền phụ ngẫu nhiên. Khuyên dùng chỉ để nhận thư. Cần cấu hình bản ghi MX ký tự đại diện trên tên miền gốc — xem tài liệu tên miền phụ ngẫu nhiên.",
      "zh": "启用后，创建出来的地址会自动挂在随机子域名下，建议仅用于收件。需要在基础域名 DNS 中配置通配 MX 记录，详见随机子域名文档。"
    }
  },
  "views.Redeem": {
    "address": {
      "en": "Địa chỉ email",
      "zh": "邮箱地址"
    },
    "addressCredential": {
      "en": "Thông tin xác thực truy cập hộp thư",
      "zh": "邮箱访问凭证"
    },
    "addressPassword": {
      "en": "Mật khẩu địa chỉ",
      "zh": "邮箱密码"
    },
    "addressSuccess": {
      "en": "Quy đổi hoàn tất. Hãy lưu giữ cẩn thận thông tin hộp thư bên dưới.",
      "zh": "兑换成功，请妥善保存以下邮箱凭证。"
    },
    "autoName": {
      "en": "Tạo tự động",
      "zh": "自动生成"
    },
    "back": {
      "en": "Quay lại hộp thư",
      "zh": "返回邮箱"
    },
    "balanceDescription": {
      "en": "Quy đổi {amount} lượt gửi thư cho một hộp thư.",
      "zh": "为指定邮箱兑换 {amount} 次发信额度。"
    },
    "balanceSuccess": {
      "en": "Đã cộng {amount} lượt gửi thư cho {address}.",
      "zh": "已为 {address} 增加 {amount} 次发信额度。"
    },
    "balanceTitle": {
      "en": "Lượt gửi thư",
      "zh": "发信额度"
    },
    "checkCode": {
      "en": "Kiểm tra mã",
      "zh": "查询兑换码"
    },
    "codeLabel": {
      "en": "Mã quy đổi",
      "zh": "兑换码"
    },
    "codePlaceholder": {
      "en": "Nhập mã của bạn",
      "zh": "输入你的兑换码"
    },
    "categoryTitle": {
      "en": "Quyền lợi khả dụng",
      "zh": "可兑换权益"
    },
    "confirmBalance": {
      "en": "Xác nhận quy đổi",
      "zh": "确认兑换"
    },
    "confirmRole": {
      "en": "Xác nhận quy đổi",
      "zh": "确认兑换"
    },
    "createAddress": {
      "en": "Quy đổi hộp thư",
      "zh": "兑换邮箱地址"
    },
    "customSubdomain": {
      "en": "Tên miền phụ tùy chỉnh",
      "zh": "自定义子域名"
    },
    "expired": {
      "en": "Đã hết hạn",
      "zh": "已过期"
    },
    "getCode": {
      "en": "Nhận mã quy đổi",
      "zh": "获取兑换码"
    },
    "noPrefixDescription": {
      "en": "Quy đổi một hộp thư không có tiền tố cố định.",
      "zh": "可兑换 1 个无前缀邮箱地址。"
    },
    "normalDomain": {
      "en": "Tên miền thường",
      "zh": "普通域名"
    },
    "openAddress": {
      "en": "Mở hộp thư",
      "zh": "打开邮箱"
    },
    "prefixDescription": {
      "en": "Quy đổi một hộp thư bắt đầu bằng {prefix}.",
      "zh": "可兑换 1 个以 {prefix} 开头的邮箱地址。"
    },
    "prefixTitle": {
      "en": "Hộp thư riêng",
      "zh": "专属邮箱"
    },
    "randomName": {
      "en": "Tạo tên ngẫu nhiên",
      "zh": "随机生成"
    },
    "randomSubdomain": {
      "en": "Tên miền phụ ngẫu nhiên",
      "zh": "随机子域名"
    },
    "redeemAnother": {
      "en": "Quy đổi mã khác",
      "zh": "继续兑换"
    },
    "redeemed": {
      "en": "Đã sử dụng",
      "zh": "已使用"
    },
    "redeemNow": {
      "en": "Quy đổi ngay",
      "zh": "立即兑换"
    },
    "roleDescription": {
      "en": "Cấp quyền lợi vai trò {role} cho một tài khoản chỉ định.",
      "zh": "为指定账号开通 {role} 角色权益。"
    },
    "roleSuccess": {
      "en": "Quyền lợi vai trò {role} đã được kích hoạt cho {email}.",
      "zh": "已为 {email} 开通 {role} 角色权益。"
    },
    "roleTitle": {
      "en": "Quyền lợi vai trò",
      "zh": "角色权益"
    },
    "targetAddress": {
      "en": "Địa chỉ email nhận",
      "zh": "目标邮箱地址"
    },
    "unused": {
      "en": "Chưa sử dụng",
      "zh": "未使用"
    },
    "success": {
      "en": "Quy đổi hoàn tất",
      "zh": "兑换成功"
    },
    "title": {
      "en": "Quy đổi quyền lợi",
      "zh": "兑换权益"
    },
    "userEmail": {
      "en": "Tài khoản nhận",
      "zh": "接收账号"
    },
    "viewResult": {
      "en": "Xem kết quả quy đổi",
      "zh": "查看兑换结果"
    },
    "userEmailPlaceholder": {
      "en": "Nhập email tài khoản",
      "zh": "请输入账号邮箱"
    }
  },
  "views.admin.Webhook": {
    "enableAllowList": {
      "en": "Bật danh sách trắng (Chỉ cho phép người dùng cụ thể sử dụng webhook)",
      "zh": "启用白名单 (限制 webhook 访问权限，只有白名单中的用户可以使用)"
    },
    "manualInputPrompt": {
      "en": "Nhập và nhấn Enter để thêm",
      "zh": "输入后按回车键添加"
    },
    "notEnabled": {
      "en": "Webhook chưa được bật",
      "zh": "Webhook 未开启"
    },
    "save": {
      "en": "Lưu",
      "zh": "保存"
    },
    "successTip": {
      "en": "Thành công",
      "zh": "成功"
    },
    "webhookAllowList": {
      "en": "Danh sách trắng Webhook (Nhập địa chỉ email được phép dùng webhook và nhấn Enter)",
      "zh": "Webhook 白名单(请输入允许使用webhook 的邮箱地址, 回车增加)"
    }
  },
  "views.common.AdminContact": {
    "adminContact": {
      "en": "Nếu bạn cần hỗ trợ, vui lòng liên hệ quản trị viên ({msg})",
      "zh": "如果你需要帮助，请联系管理员 ({msg})"
    }
  }
} as const

type MessageRegistry = typeof MESSAGE_REGISTRY

export type MessageNamespace = keyof MessageRegistry
export type MessageKey<N extends MessageNamespace> = keyof MessageRegistry[N]

export const getMessageSource = <N extends MessageNamespace>(
  namespace: N,
  key: MessageKey<N>,
  locale: 'en' | 'zh',
) => {
  return MESSAGE_REGISTRY[namespace]?.[key]?.[locale]
}
