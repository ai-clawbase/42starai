// Client-side language synchronization for static legal & support pages on 42star.ai
// Raw HTML remains 100% English for D&B, Apple, and search crawlers; browsers sync seamlessly with localStorage("42star.lang").

(function () {
  const STORAGE_KEY = '42star.lang';
  const SITE = {
    legalName: '42Star AI, Inc.',
    address: '131 Continental Dr, Suite 305, Newark, DE 19713, United States',
    email: 'support@42star.ai',
  };

  const CHROME = {
    'zh-CN': {
      nav: ['首页', '产品', '定价', '隐私', '条款', '退款', '支持'],
      back: '← 返回 42Star.ai',
      footCopy: '© 2026 42Star AI, Inc. 保留所有权利。',
      footLinks: ['隐私政策', '服务条款', '退款政策', '支持'],
      policyMeta: [
        '运营主体：42Star AI, Inc.',
        '生效日期：2026年6月25日',
        '联系邮箱：<a href="mailto:support@42star.ai" style="color:var(--fg-dim);">support@42star.ai</a>',
      ],
      supportMeta: [
        '运营主体：42Star AI, Inc.',
        '注册地：美国特拉华州公司（Delaware Corporation）',
        '联系邮箱：<a href="mailto:support@42star.ai" style="color:var(--fg-dim);">support@42star.ai</a>',
      ],
    },
    'zh-TW': {
      nav: ['首頁', '產品', '定價', '隱私', '條款', '退款', '支援'],
      back: '← 返回 42Star.ai',
      footCopy: '© 2026 42Star AI, Inc. 保留所有權利。',
      footLinks: ['隱私政策', '服務條款', '退款政策', '支援'],
      policyMeta: [
        '營運主體：42Star AI, Inc.',
        '生效日期：2026年6月25日',
        '聯絡信箱：<a href="mailto:support@42star.ai" style="color:var(--fg-dim);">support@42star.ai</a>',
      ],
      supportMeta: [
        '營運主體：42Star AI, Inc.',
        '註冊地：美國德拉瓦州公司（Delaware Corporation）',
        '聯絡信箱：<a href="mailto:support@42star.ai" style="color:var(--fg-dim);">support@42star.ai</a>',
      ],
    },
  };

  const PAGES = {
    privacy: {
      'zh-CN': {
        docTitle: '隐私政策 — 42Star AI, Inc.',
        kicker: '法律与合规 · 隐私',
        title: '隐私政策',
        metaType: 'policy',
        body: `
          <div class="legal-card"><p style="margin:0;"><strong>语言说明：</strong>本中文版本仅供阅读参考。如与英文版本存在任何差异，以美国特拉华州法律下的英文原版为准。</p></div>
          <p>本隐私政策说明 <strong>${SITE.legalName}</strong>（以下简称“42Star AI”或“我们”，一家美国特拉华州注册公司，注册办公地址：${SITE.address}）在您访问 <a href="https://42star.ai/">https://42star.ai</a> 或使用我们的软件产品——包括 <strong>ClawLego</strong>（macOS 与 U 盘便携桌面端软件）及 <strong>Lumi</strong>（iOS 移动应用）（统称“本服务”）时，如何收集、使用、保存、共享和保护您的个人信息。</p>

          <h2>1. 本地优先原则</h2>
          <p>我们的个人 Agent 软件以<strong>本地优先（Local-First）架构</strong>为核心。在 ClawLego 中，您的 Agent 配置、工作空间、笔记和产出主要以文件形式保存在您自己的设备上，而非我们的服务器。我们仅收集为验证统一 42Star 账号、交付您主动发起的云端功能、管理订阅以及提供技术支持所必需的最少个人信息。</p>

          <h2>2. 我们收集的信息</h2>
          <ul>
            <li><strong>账号与身份验证信息：</strong>当您注册或登录 42Star 账号时，我们会收集您的电子邮箱并处理六位一次性验证码（OTP），在早鸟邀请期还会处理邀请码。网页端仅设置一枚仅限本域的安全 <code>HttpOnly</code> 会话 Cookie（<code>__Host-42star_session</code>）用于维持登录状态，以及一项本地语言偏好（<code>localStorage</code> 键 <code>42star.lang</code>）。</li>
            <li><strong>本地工作空间与模型凭证（ClawLego）：</strong>您在 ClawLego 本地工作空间中的文件，以及您自行配置的第三方 AI 服务商 API Key 均保存在本地设备上。除非您主动调用云同步或云端推理功能，否则我们不会将本地工作空间文件上传至我们的服务器。</li>
            <li><strong>移动端、语音与云同步数据（Lumi 及云端功能）：</strong>当您在 iOS 上使用 Lumi 或通过 42Star 账号主动启用云端 AI 功能时，我们会处理您提交的文本提示、可选语音输入、偏好设置与任务同步记录。在 iOS 上，仅当您主动发起语音采集时才会请求麦克风或语音识别权限；原始语音仅用于转写您的请求，转写完成后不会在服务器留存录音（除非您明确主动保存）。</li>
            <li><strong>账单与订阅元数据：</strong>包括订阅档位、续费状态与交易凭证。支付卡信息由支付服务商或 Apple（针对 Apple App Store 应用内购）直接处理，<strong>我们的服务器不收集也不存储任何支付卡号</strong>。</li>
            <li><strong>支持通信与安全日志：</strong>当您发邮件至 <a href="mailto:${SITE.email}">${SITE.email}</a> 时，我们会保留往来邮件以便处理您的请求。基础设施会记录最基本的技术日志（如 IP 地址、请求时间与错误码），仅用于限流、防滥用与保障服务稳定性。</li>
          </ul>
          <p><strong>无广告追踪：</strong>我们不嵌入第三方广告 SDK、跨站行为广告追踪器，也不进行跨 App 追踪（Apple App Tracking Transparency 追踪）。</p>

          <h2>3. 信息用途与合法依据</h2>
          <p>我们仅将个人信息用于：（a）在 ClawLego 与 Lumi 间验证并维护您的统一 42Star 账号；（b）提供 AI 推理、跨端同步与订阅权益；（c）响应技术支持与法律请求；（d）保障服务安全与防滥用。</p>
          <p>在适用欧盟 GDPR 或英国 UK GDPR 的情形下，我们的处理合法依据包括：<strong>履行合同</strong>（交付您请求的服务）、<strong>您的明确同意</strong>（例如可选麦克风权限或云端 AI 请求）、<strong>合法利益</strong>（安全防护与服务稳定）以及<strong>履行法定义务</strong>。</p>
          <p><strong>不出售、不用于广告共享、不用于第三方模型训练：</strong>${SITE.legalName} 不会出售或共享（用于跨上下文行为广告）您的个人信息，亦不允许第三方 AI 服务商使用经由我们托管 API 传输的私密工作空间数据来训练基础模型。</p>

          <h2>4. 第三方 AI 与基础设施子处理者</h2>
          <p>当您主动发起 AI 请求或使用云端功能时，我们仅向经审核的子处理者传输完成该请求所需的最小上下文。<strong>我们委托的所有第三方 AI 与基础设施服务商均受合同约束，必须提供与本隐私政策同等或更高水平的用户数据保护</strong>，且禁止将 API 提示词数据用于训练模型：</p>
          <ul>
            <li><strong>AI 推理服务商：</strong>OpenAI、Anthropic 及 Google（Gemini API），仅在您提交 AI 提示词时用于生成回复（或您自带 API Key 时所选定的对应服务商）。</li>
            <li><strong>云托管、边缘安全与事务邮件：</strong>Cloudflare（站点托管、边缘 Worker 与收信路由）及 Resend / Amazon SES（验证码与支持邮件投递）。</li>
            <li><strong>应用分发与计费：</strong>Apple Inc.（负责 iOS 分发及 Apple App Store 应用内购，适用 Apple 隐私政策）。</li>
          </ul>

          <h2>5. 数据保留周期与账号删除</h2>
          <ul>
            <li><strong>账号与同步数据：</strong>在您的 42Star 账号存续期间保留，直至您主动删除账号。</li>
            <li><strong>临时语音输入：</strong>转写完成后即时丢弃，不在服务器留存原始音频文件。</li>
            <li><strong>安全与限流日志：</strong>最长保留 90 天用于防滥用与故障排查，到期后清除。</li>
            <li><strong>账单与支持记录：</strong>仅在解决支持请求或满足美国税务与会计合规法定义务所需期限内保留。</li>
          </ul>
          <div class="legal-card">
            <p style="margin-top:0;"><strong>如何删除您的数据与 42Star 账号：</strong></p>
            <ul style="margin-bottom:0;">
              <li><strong>本地数据（ClawLego）：</strong>您可以随时在 Mac 或便携 U 盘上直接删除本地工作空间文件夹与本地凭证。</li>
              <li><strong>42Star 账号与服务器端数据：</strong>您可在安装后的 Lumi iOS 应用设置中直接永久删除 42Star 账号，或使用注册邮箱发送邮件至 <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a>，邮件标题注明 <strong>"Account Deletion Request"</strong>。经核验的删除请求将在 30 天内完成处理。</li>
              <li><strong>苹果订阅特别提醒：</strong>删除 42Star 账号仅清除我们服务器上的账号数据，<strong>不会自动取消正在生效的 Apple App Store 订阅</strong>。如您有在订的 iOS 订阅，请另行在 <strong>iOS 设置 → [您的姓名] → 订阅</strong> 中取消。</li>
            </ul>
          </div>

          <h2>6. 您的隐私权利（美国 CCPA/CPRA 与欧盟/英国 GDPR）</h2>
          <p>依据您所在司法管辖区的法律，您有权访问、更正、导出或删除您的个人信息，限制或反对特定处理，随时撤回同意，并拒绝任何个人信息出售或广告共享（我们不出售也不共享个人信息）。您行使任何隐私权利均不会受到歧视。如需行使权利，请发送邮件至 <a href="mailto:${SITE.email}">${SITE.email}</a>。</p>

          <h2>7. 儿童隐私</h2>
          <p>本服务不面向 13 周岁以下儿童（或当地法律规定的 16 周岁以下未成年人），我们不会故意收集儿童个人信息。如发现误收集情况，请联系 <a href="mailto:${SITE.email}">${SITE.email}</a>，我们将立即删除。</p>

          <h2>8. 数据安全与跨境传输</h2>
          <p>我们采用传输层 HTTPS/TLS 加密、<code>Secure</code> 与 <code>HttpOnly</code> 仅限本域 Cookie、严格租户隔离及本地优先最小化收集来保护数据。由于 ${SITE.legalName} 是面向全球运营的美国公司，有限的账号与推理数据可能会在美国或子处理者所在司法管辖区处理，并采取适当合规保障措施。</p>

          <h2>9. 政策变更与联系方式</h2>
          <p>随着产品演进，我们可能会更新本隐私政策，重大变更将发布于本页并更新生效日期。如有任何隐私疑问或请求，请联系：</p>
          <p><strong>${SITE.legalName}</strong><br />注册地址：${SITE.address}<br />邮箱：<a href="mailto:${SITE.email}">${SITE.email}</a></p>
        `,
      },
      'zh-TW': {
        docTitle: '隱私政策 — 42Star AI, Inc.',
        kicker: '法律與合規 · 隱私',
        title: '隱私政策',
        metaType: 'policy',
        body: `
          <div class="legal-card"><p style="margin:0;"><strong>語言說明：</strong>本中文版本僅供閱讀參考。如與英文版本存在任何差異，以美國德拉瓦州法律下的英文原版為準。</p></div>
          <p>本隱私政策說明 <strong>${SITE.legalName}</strong>（以下簡稱「42Star AI」或「我們」，美國德拉瓦州註冊公司，註冊辦公地址：${SITE.address}）在您造訪 <a href="https://42star.ai/">https://42star.ai</a> 或使用我們的軟體產品——包括 <strong>ClawLego</strong>（macOS 與隨身碟便攜桌面端軟體）及 <strong>Lumi</strong>（iOS 行動應用）（統稱「本服務」）時，如何收集、使用、保存、共享和保護您的個人資訊。</p>

          <h2>1. 本地優先原則</h2>
          <p>我們的個人 Agent 軟體以<strong>本地優先（Local-First）架構</strong>為核心。在 ClawLego 中，您的 Agent 設定、工作空間、筆記和產出主要以檔案形式儲存在您自己的裝置上，而非我們的伺服器。我們僅收集為驗證統一 42Star 帳號、交付您主動發起的雲端功能、管理訂閱及提供技術支援所需的最少個人資訊。</p>

          <h2>2. 我們收集的資訊</h2>
          <ul>
            <li><strong>帳號與身分驗證資訊：</strong>當您註冊或登入 42Star 帳號時，我們會收集您的電子信箱並處理六位一次性驗證碼（OTP），於早鳥邀請期亦會處理邀請碼。網頁端僅設定一枚限本域的安全 <code>HttpOnly</code> 工作階段 Cookie（<code>__Host-42star_session</code>）及一項本地語言偏好（<code>localStorage</code> 鍵 <code>42star.lang</code>）。</li>
            <li><strong>本地工作空間與模型憑證（ClawLego）：</strong>您在 ClawLego 本地工作空間的檔案與自行配置的第三方 AI API Key 皆儲存在本地裝置上。除非您主動呼叫雲同步或雲端推理功能，否則不會上傳至我們的伺服器。</li>
            <li><strong>行動端、語音與雲同步資料（Lumi 及雲端功能）：</strong>當您在 iOS 使用 Lumi 或啟用雲端 AI 功能時，我們會處理您提交的文字提示、可選語音輸入、偏好與任務同步記錄。iOS 僅於您主動發起語音採集時請求麥克風或語音辨識權限；原始語音僅用於轉寫，轉寫後不於伺服器留存錄音。</li>
            <li><strong>帳單與訂閱中繼資料：</strong>訂閱方案、續費狀態與交易收據。支付卡資料由金流服務商或 Apple（針對 Apple App Store 內購）直接處理，<strong>我們的伺服器不收集亦不儲存支付卡號</strong>。</li>
            <li><strong>支援往來與安全日誌：</strong>您寄送至 <a href="mailto:${SITE.email}">${SITE.email}</a> 的信件將用於協助解決問題。基礎設施僅記錄必要技術日誌（IP、時間戳、錯誤碼）以防濫用與確保穩定。</li>
          </ul>
          <p><strong>無廣告追蹤：</strong>我們不嵌入第三方廣告 SDK、跨站行為廣告追蹤器，也不進行跨 App 追蹤（ATT）。</p>

          <h2>3. 資訊用途與合法依據</h2>
          <p>我們僅將個人資訊用於：（a）維護您的統一 42Star 帳號；（b）提供 AI 推理、跨端同步與訂閱權益；（c）回應客服與法律請求；（d）保障服務安全。適用 GDPR / UK GDPR 時，合法依據包含<strong>履行合約</strong>、<strong>您的同意</strong>、<strong>合法利益</strong>及<strong>法定義務</strong>。</p>
          <p><strong>不出售、不作廣告共享、不用於第三方模型訓練：</strong>${SITE.legalName} 不出售或共享（用於跨情境行為廣告）您的個人資訊，也不允許第三方 AI 服務商以經由我們託管 API 傳送的私密工作空間資料訓練基礎模型。</p>

          <h2>4. 第三方 AI 與基礎設施子處理者</h2>
          <p>當您主動發起 AI 請求或使用雲端功能時，我們僅傳送完成請求所需的最小上下文。<strong>我們委託的所有第三方 AI 與基礎設施服務商均受合約約束，必須提供與本隱私政策同等或更高水準的資料保護</strong>，且禁止將 API 提示詞用於訓練模型：</p>
          <ul>
            <li><strong>AI 推理服務商：</strong>OpenAI、Anthropic 與 Google（Gemini API），僅於您提交提示詞時用於生成回覆（或您自備 API Key 所選定之服務商）。</li>
            <li><strong>雲端託管、邊緣安全與事務郵件：</strong>Cloudflare 及 Resend / Amazon SES。</li>
            <li><strong>應用分發與計費：</strong>Apple Inc.（負責 iOS 分發與 App Store 內購，適用 Apple 隱私政策）。</li>
          </ul>

          <h2>5. 資料保留期間與帳號刪除</h2>
          <ul>
            <li><strong>帳號與同步資料：</strong>於您的 42Star 帳號有效期間保留，直至您刪除帳號。</li>
            <li><strong>臨時語音輸入：</strong>轉寫後立即丟棄，不於伺服器保留音訊檔。</li>
            <li><strong>安全與限流日誌：</strong>最長保留 90 天後清除。</li>
            <li><strong>帳單與支援記錄：</strong>僅於處理支援需求或符合美國稅務與會計法定義務期間保留。</li>
          </ul>
          <div class="legal-card">
            <p style="margin-top:0;"><strong>如何刪除您的資料與 42Star 帳號：</strong></p>
            <ul style="margin-bottom:0;">
              <li><strong>本地資料（ClawLego）：</strong>隨時於 Mac 或隨身碟上直接刪除本地工作空間與憑證。</li>
              <li><strong>42Star 帳號與伺服器資料：</strong>可於 Lumi iOS 應用設定中直接永久刪除帳號，或以註冊信箱寄信至 <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a>（主旨註明 <strong>"Account Deletion Request"</strong>），經核驗後於 30 天內完成刪除。</li>
              <li><strong>Apple 訂閱提醒：</strong>刪除 42Star 帳號<strong>不會自動取消有效的 Apple App Store 訂閱</strong>，請另於 <strong>iOS 設定 → [您的姓名] → 訂閱項目</strong> 取消。</li>
            </ul>
          </div>

          <h2>6. 您的隱私權利（美國 CCPA/CPRA 與歐盟/英國 GDPR）</h2>
          <p>依您所在地區法律，您享有存取、更正、匯出、刪除、限制處理、撤回同意及拒絕出售/共享個人資訊之權利（我們不出售亦不共享個人資訊）。如需行使權利，請寄信至 <a href="mailto:${SITE.email}">${SITE.email}</a>。</p>

          <h2>7. 兒童隱私</h2>
          <p>本服務不面向 13 歲以下兒童（或當地法規所定之 16 歲以下未成年人）。若發現誤收集情事，請聯絡 <a href="mailto:${SITE.email}">${SITE.email}</a>，我們將立即刪除。</p>

          <h2>8. 資料安全與跨境傳輸</h2>
          <p>我們採用 HTTPS/TLS 加密、<code>Secure</code> 與 <code>HttpOnly</code> Cookie、租戶隔離與本地優先最小化原則保護資料。作為面向全球營運的美國公司，有限的帳號與推理資料可能於美國或子處理者所在地區處理並具適當保障。</p>

          <h2>9. 政策變更與聯絡方式</h2>
          <p>重大變更將於本頁公告並更新生效日期。聯絡方式：</p>
          <p><strong>${SITE.legalName}</strong><br />註冊地址：${SITE.address}<br />信箱：<a href="mailto:${SITE.email}">${SITE.email}</a></p>
        `,
      },
    },

    terms: {
      'zh-CN': {
        docTitle: '服务条款 — 42Star AI, Inc.',
        kicker: '法律与合规 · 条款',
        title: '服务条款',
        metaType: 'policy',
        body: `
          <div class="legal-card"><p style="margin:0;"><strong>语言说明：</strong>本中文版本仅供阅读参考。如与英文版本存在任何差异，以美国特拉华州法律下的英文原版为准。</p></div>
          <p>本服务条款（“本条款”）构成您与 <strong>${SITE.legalName}</strong>（美国特拉华州注册公司，注册办公地址：${SITE.address}，“42Star AI”或“我们”）之间具有法律约束力的协议，适用于您对 <a href="https://42star.ai/">https://42star.ai</a>、<strong>ClawLego</strong>、<strong>Lumi</strong> 及相关服务（统称“本服务”）的访问与使用。创建账号、下载软件或使用本服务，即表示您同意本条款与我们的<a href="/privacy/">隐私政策</a>。</p>

          <h2>1. 资格与账号</h2>
          <ul>
            <li>您须年满 13 周岁（或您所在司法管辖区的最低法定数字同意年龄）。如代表组织使用，您声明有权约束该组织。</li>
            <li>同一个 42Star 账号可用于 ClawLego 与 Lumi。您需妥善保管邮箱权限、本地设备凭证及自行连接的第三方 API Key。</li>
            <li>早鸟测试期间，新账号注册可能需要邀请码。</li>
          </ul>

          <h2>2. 软件许可与知识产权</h2>
          <p>在您遵守本条款的前提下，${SITE.legalName} 授予您一项有限的、非排他的、不可转让的、可撤销的许可，仅限您个人或经授权的内部业务用途下载、安装和使用 ClawLego 与 Lumi。本服务及其软件、设计、商标、标识与文档的全部知识产权均归 <strong>${SITE.legalName}</strong> 及其许可方独家所有。</p>

          <h2>3. 订阅、计费与自动续费</h2>
          <ul>
            <li><strong>定价与币种：</strong>所有付费计划均以美元（USD）计价：<strong>Explorer（免费版）</strong>（$0/月）、<strong>Cyber-Self（Pro 版）</strong>（$19.90/月）、<strong>Constellation（团队版）</strong>（$500/月，含最多 20 个席位）及企业定制方案。</li>
            <li><strong>网页端订阅：</strong>付费网页订阅按月自动续费直至取消。您可随时在账号账单设置中取消，或在续费日前发邮件至 <a href="mailto:${SITE.email}">${SITE.email}</a> 取消。退款资格详见<a href="/refund/">退款与取消政策</a>。</li>
            <li><strong>Apple App Store 订阅（Lumi iOS）：</strong>iOS 订阅款项在确认购买时通过您的 Apple 账户扣除。除非您在<strong>当前订阅周期结束前至少 24 小时</strong>关闭自动续订，否则订阅将自动续期。您的 Apple 账户将在当前周期结束前 24 小时内按对应方案价格扣取续费款项。您可随时在 <strong>iOS 设置 → [您的姓名] → 订阅</strong> 中管理或取消订阅。如提供免费试用，购买订阅后任何未使用的试用期将失效。价格如有变更，我们将依据 App Store 政策提前通知。</li>
          </ul>

          <h2>4. Apple App Store 专项条款（iOS EULA 声明）</h2>
          <p>当您通过 Apple App Store 下载或使用 Lumi 或 42Star AI 的其他 iOS 应用（“iOS 应用”）时，适用以下补充条款：</p>
          <ul>
            <li><strong>主体确认：</strong>本条款仅在您与 ${SITE.legalName} 之间订立，而非与 Apple Inc.（“Apple”）订立。${SITE.legalName}（而非 Apple）对 iOS 应用及其内容承担全部责任。</li>
            <li><strong>许可范围：</strong>您获得的为不可转让许可，仅限在您拥有或控制的 Apple 品牌设备上按照《Apple 媒体服务条款和条件》中的使用规则使用。</li>
            <li><strong>维护与支持：</strong>${SITE.legalName} 全权负责 iOS 应用的维护与支持服务，Apple 不承担任何维护或支持义务。</li>
            <li><strong>质保责任：</strong>如 iOS 应用未能符合任何适用质保，您可通知 Apple，Apple 将退还您就该 iOS 应用支付的购买价款（如有）；在适用法律允许的最大范围内，Apple 不承担任何其他质保义务。</li>
            <li><strong>产品索赔与知识产权侵权：</strong>由 ${SITE.legalName}（而非 Apple）负责处理与 iOS 应用相关的任何产品责任、合规、消费者保护或隐私索赔，以及任何第三方知识产权侵权索赔的调查、抗辩、和解与清偿。</li>
            <li><strong>合规声明：</strong>您声明并保证：（i）您不位于受美国政府禁运或被指定为“支持恐怖主义”的国家或地区；（ii）您未被列入任何美国政府禁止或限制方名单。</li>
            <li><strong>第三方条款与第三方受益人：</strong>使用 iOS 应用时须遵守适用的第三方协议（如无线数据服务协议）。Apple 及其子公司系本条款关于 iOS 应用的第三方受益人，您接受本条款后，Apple 有权作为第三方受益人向您主张执行本条款。</li>
          </ul>

          <h2>5. 您的内容与所有权</h2>
          <p>您保留使用 ClawLego 与 Lumi 创建或保存的所有工作空间文件、提示词、笔记、代码及产出（“用户内容”）的全部所有权。您仅授予 ${SITE.legalName} 为响应您的指令提供服务所必需的有限、非排他许可。</p>

          <h2>6. 可接受使用规范</h2>
          <p>您同意不利用本服务从事违法侵权行为、传播恶意软件、未经授权访问或破坏基础设施、绕过鉴权/限流/租户边界，或在法律/书面许可范围之外反向工程或转售本服务。</p>

          <h2>7. AI 输出与免责声明</h2>
          <p>AI 生成内容可能存在不完整、不准确或过时情形。在将输出用于法律、金融、医疗、安全关键或生产决策前，您需独立审阅核实。在适用法律允许的最大范围内，本服务按“现状”与“可用性”提供，不附带任何明示或默示担保。</p>

          <h2>8. 责任限制</h2>
          <p>在法律允许的最大范围内，${SITE.legalName} 及其高管、董事与关联方不对任何间接、附带、特殊、后果性或惩罚性损害或利润/数据损失负责。我们对与本服务相关的全部索赔承担的总计责任上限不超过：（a）索赔前 12 个月内您向 ${SITE.legalName} 实际支付的金额，或（b）100 美元（以较高者为准）。</p>

          <h2>9. 终止与条款变更</h2>
          <p>您可随时停止使用并删除账号。如您严重违反本条款或引发安全/法律风险，我们可暂停或终止访问。我们可能会不时更新本条款并在本页公布新版本及生效日期；变更生效后继续使用即视为接受。</p>

          <h2>10. 适用法律与管辖</h2>
          <p>本条款受<strong>美国特拉华州法律（State of Delaware, United States）</strong>管辖并据其解释（不适用法律冲突规则）。未能协商解决的争议应专属提交位于美国特拉华州的州法院或联邦法院管辖。</p>

          <h2>11. 联系方式</h2>
          <p>如有疑问或法律通知，请联系 <strong>${SITE.legalName}</strong>：<a href="mailto:${SITE.email}">${SITE.email}</a>，或致函注册办公地址：${SITE.address}。</p>
        `,
      },
      'zh-TW': {
        docTitle: '服務條款 — 42Star AI, Inc.',
        kicker: '法律與合規 · 條款',
        title: '服務條款',
        metaType: 'policy',
        body: `
          <div class="legal-card"><p style="margin:0;"><strong>語言說明：</strong>本中文版本僅供閱讀參考。如與英文版本存在任何差異，以美國德拉瓦州法律下的英文原版為準。</p></div>
          <p>本服務條款（「本條款」）構成您與 <strong>${SITE.legalName}</strong>（美國德拉瓦州註冊公司，註冊辦公地址：${SITE.address}）之間具法律約束力的協議，適用於您對 <a href="https://42star.ai/">https://42star.ai</a>、<strong>ClawLego</strong>、<strong>Lumi</strong> 及相關服務的存取與使用。使用本服務即表示您同意本條款及<a href="/privacy/">隱私政策</a>。</p>

          <h2>1. 資格與帳號</h2>
          <ul>
            <li>您須年滿 13 歲（或所在司法管轄區最低法定數位同意年齡）。代表組織使用者，聲明具約束該組織之權限。</li>
            <li>單一 42Star 帳號可通用於 ClawLego 與 Lumi。請妥善保管信箱存取權、本地憑證與自備 API Key。</li>
            <li>早鳥測試期間，新帳號註冊可能需要邀請碼。</li>
          </ul>

          <h2>2. 軟體授權與智慧財產權</h2>
          <p>於您遵守本條款前提下，${SITE.legalName} 授予您有限、非排他、不可轉讓、可撤銷之授權，以供個人或經授權內部業務使用 ClawLego 與 Lumi。本服務之全部智慧財產權均歸 <strong>${SITE.legalName}</strong> 及其授權方獨家所有。</p>

          <h2>3. 訂閱、計費與自動續費</h2>
          <ul>
            <li><strong>定價與幣別：</strong>均以美元（USD）計價：<strong>Explorer（免費版）</strong>（$0/月）、<strong>Cyber-Self（Pro 版）</strong>（$19.90/月）、<strong>Constellation（團隊版）</strong>（$500/月，含最多 20 席）及企業客製方案。</li>
            <li><strong>網頁端訂閱：</strong>按月自動續費直至取消；您可隨時於帳號帳單設定或於續費日前寄信至 <a href="mailto:${SITE.email}">${SITE.email}</a> 取消。退款規則見<a href="/refund/">退款與取消政策</a>。</li>
            <li><strong>Apple App Store 訂閱（Lumi iOS）：</strong>款項於確認購買時自 Apple 帳號扣款。除非於<strong>當期結束前至少 24 小時</strong>關閉自動續訂，否則將自動續約並於當期結束前 24 小時內扣款。可隨時於 <strong>iOS 設定 → [您的姓名] → 訂閱項目</strong> 管理或取消。</li>
          </ul>

          <h2>4. Apple App Store 專項條款（iOS EULA 聲明）</h2>
          <ul>
            <li><strong>主體確認：</strong>本條款僅訂立於您與 ${SITE.legalName} 之間，非 Apple Inc.；${SITE.legalName} 對 iOS 應用及內容負全責。</li>
            <li><strong>授權範圍：</strong>限於您擁有或控制之 Apple 品牌裝置上依《Apple 媒體服務條款與約定》使用規則使用，不可轉讓。</li>
            <li><strong>維護與支援：</strong>由 ${SITE.legalName} 全權負責，Apple 無維護或支援義務。</li>
            <li><strong>保固、索賠與侵權：</strong>若不符適用保固，可通知 Apple 退還購買價款（如有），此外 Apple 不負保固義務；產品責任、合規、隱私與第三方智慧財產權侵權抗辯皆由 ${SITE.legalName} 負責。</li>
            <li><strong>合規與第三方受益人：</strong>您保證非位於美國禁運地區亦非受制裁對象，並遵守適用第三方協議。Apple 及其子公司為本條款就 iOS 應用之第三方受益人。</li>
          </ul>

          <h2>5. 您的內容與所有權</h2>
          <p>您保留在 ClawLego 與 Lumi 中建立或儲存的所有工作空間檔案、提示詞、筆記、程式碼與產出之完整所有權。</p>

          <h2>6. 可接受使用規範</h2>
          <p>不得將本服務用於違法侵權、散播惡意軟體、未授權存取、繞過限流或租戶邊界，或未經許可之反向工程與轉售。</p>

          <h2>7. AI 輸出與免責聲明</h2>
          <p>AI 產出可能不完整或不準確，於法律、財務、醫療或關鍵決策前請獨立查核。本服務依「現狀」提供，於法律允許最大範圍內不附帶任何明示或默示保證。</p>

          <h2>8. 責任限制</h2>
          <p>於法律允許最大範圍內，${SITE.legalName} 不對間接、附帶、衍生或懲罰性損害負責；總責任上限為索賠前 12 個月您支付予 ${SITE.legalName} 之總額或 100 美元（以較高者為準）。</p>

          <h2>9. 終止與條款修訂</h2>
          <p>您可隨時停用並刪除帳號。我們得更新本條款並公告於本頁，生效後繼續使用即表示同意。</p>

          <h2>10. 適用法律與管轄</h2>
          <p>本條款受<strong>美國德拉瓦州法律（State of Delaware, United States）</strong>管轄（不適用法律衝突原則），爭議專屬由德拉瓦州州法院或聯邦法院管轄。</p>

          <h2>11. 聯絡方式</h2>
          <p><strong>${SITE.legalName}</strong> · 註冊地址：${SITE.address} · 信箱：<a href="mailto:${SITE.email}">${SITE.email}</a></p>
        `,
      },
    },

    refund: {
      'zh-CN': {
        docTitle: '退款与取消政策 — 42Star AI, Inc.',
        kicker: '法律与合规 · 账单',
        title: '退款与取消政策',
        metaType: 'policy',
        body: `
          <div class="legal-card"><p style="margin:0;"><strong>语言说明：</strong>本中文版本仅供阅读参考。如与英文版本存在任何差异，以美国特拉华州法律下的英文原版为准。</p></div>
          <p>本政策说明 <strong>${SITE.legalName}</strong> 旗下付费订阅——包括 <strong>Cyber-Self（Pro 版）</strong>（$19.90/月）与 <strong>Constellation（团队版）</strong>（$500/月，含 20 席）——的取消与退款规则。</p>

          <h2>1. 网页端直接订阅</h2>
          <ul>
            <li><strong>如何取消：</strong>您可随时在下一个计费日前通过账号账单设置取消，或使用注册邮箱发邮件至 <a href="mailto:${SITE.email}?subject=Cancel%20Subscription">${SITE.email}</a> 申请取消。取消后您可继续使用至当前已付费周期结束，后续不再扣费。</li>
            <li><strong>7 天退款窗口：</strong>新购买的网页端付费订阅，自首次购买之日起 <strong>7 个自然日内</strong>可申请全额退款。</li>
            <li><strong>如何申请退款：</strong>请使用注册账号邮箱发信至 <a href="mailto:${SITE.email}?subject=Refund%20Request">${SITE.email}</a>，写明购买日期及收据/订单编号。审核通过后，款项将于 5–10 个工作日原路退回。</li>
          </ul>

          <h2>2. Apple App Store 内购订阅（Lumi iOS）</h2>
          <p>通过 <strong>Apple App Store</strong> 购买的订阅和应用内购由 Apple 独立扣款与结算，${SITE.legalName} 无法直接处理或退回 App Store 账单。</p>
          <ul>
            <li><strong>取消订阅：</strong>在 iPhone 或 iPad 上打开 <strong>设置 → [您的姓名] → 订阅</strong>，选择 Lumi 并在当前周期结束前至少 24 小时取消。</li>
            <li><strong>申请退款：</strong>访问 Apple 官方退款入口 <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a> 并登录购买时使用的 Apple 账户提交申请。</li>
          </ul>

          <h2>3. Constellation（团队版）与企业合同</h2>
          <p><strong>Constellation（团队版）</strong>（$500/月，最多 20 席）及企业定制方案的计费、席位调整与退款规则以对应订单表或发票为准，如需协助请联系 <a href="mailto:${SITE.email}">${SITE.email}</a>。</p>

          <h2>4. 联系方式</h2>
          <p><strong>${SITE.legalName}</strong><br />注册地址：${SITE.address}<br />邮箱：<a href="mailto:${SITE.email}">${SITE.email}</a></p>
        `,
      },
      'zh-TW': {
        docTitle: '退款與取消政策 — 42Star AI, Inc.',
        kicker: '法律與合規 · 帳單',
        title: '退款與取消政策',
        metaType: 'policy',
        body: `
          <div class="legal-card"><p style="margin:0;"><strong>語言說明：</strong>本中文版本僅供閱讀參考。如與英文版本存在任何差異，以美國德拉瓦州法律下的英文原版為準。</p></div>
          <p>本政策說明 <strong>${SITE.legalName}</strong> 旗下付費訂閱——包含 <strong>Cyber-Self（Pro 版）</strong>（$19.90/月）與 <strong>Constellation（團隊版）</strong>（$500/月，含 20 席）——之取消與退款規則。</p>

          <h2>1. 網頁端直接訂閱</h2>
          <ul>
            <li><strong>如何取消：</strong>可隨時於下次計費日前透過帳號帳單設定取消，或以註冊信箱寄信至 <a href="mailto:${SITE.email}?subject=Cancel%20Subscription">${SITE.email}</a> 取消。取消後可使用至當期結束，不再扣款。</li>
            <li><strong>7 天退款期限：</strong>新購網頁端付費訂閱自首次購買日起 <strong>7 個日曆日內</strong>可申請全額退款。</li>
            <li><strong>退款申請方式：</strong>以註冊信箱寄信至 <a href="mailto:${SITE.email}?subject=Refund%20Request">${SITE.email}</a> 並附購買日期與收據編號，核准後於 5–10 個工作日退回原付款方式。</li>
          </ul>

          <h2>2. Apple App Store 內購訂閱（Lumi iOS）</h2>
          <p>透過 <strong>Apple App Store</strong> 購買之訂閱由 Apple 專責計費，${SITE.legalName} 無法直接處理或退回 App Store 款項。</p>
          <ul>
            <li><strong>取消訂閱：</strong>於 iPhone / iPad 開啟 <strong>設定 → [您的姓名] → 訂閱項目</strong>，選擇 Lumi 並於當期結束前至少 24 小時取消。</li>
            <li><strong>申請退款：</strong>造訪 Apple 官方入口 <a href="https://reportaproblem.apple.com/" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a> 提交申請。</li>
          </ul>

          <h2>3. Constellation（團隊版）與企業合約</h2>
          <p><strong>Constellation（團隊版）</strong>（$500/月，最多 20 席）及企業客製合約依對應訂單或發票條款執行，請聯絡 <a href="mailto:${SITE.email}">${SITE.email}</a>。</p>

          <h2>4. 聯絡方式</h2>
          <p><strong>${SITE.legalName}</strong><br />註冊地址：${SITE.address}<br />信箱：<a href="mailto:${SITE.email}">${SITE.email}</a></p>
        `,
      },
    },

    support: {
      'zh-CN': {
        docTitle: '支持与联系 — 42Star AI, Inc.',
        kicker: '公司 · 支持',
        title: '支持与联系',
        metaType: 'support',
        body: `
          <p><strong>${SITE.legalName}</strong> 是一家于 2026 年 6 月 25 日在美国特拉华州注册成立的软件公司，专注打造本地优先的个人 AI Agent 产品——桌面端的 <strong>ClawLego</strong>（macOS）与移动端的 <strong>Lumi</strong>（iPhone / iOS）。</p>

          <div class="legal-grid">
            <div class="legal-kv">
              <div class="legal-kv-k">法定公司主体</div>
              <div class="legal-kv-v"><strong>${SITE.legalName}</strong><br />美国特拉华州公司（Delaware Corporation）</div>
            </div>
            <div class="legal-kv">
              <div class="legal-kv-k">注册办公地址</div>
              <div class="legal-kv-v">${SITE.address}</div>
            </div>
            <div class="legal-kv">
              <div class="legal-kv-k">支持、隐私与商务联系</div>
              <div class="legal-kv-v"><a href="mailto:${SITE.email}">${SITE.email}</a><br /><span style="color:var(--fg-mute); font-size:12px;">通常在 2 个工作日内回复</span></div>
            </div>
          </div>

          <h2>常见问题（FAQ）</h2>

          <h3>1. ClawLego 和 Lumi 如何共用同一个账号？</h3>
          <p>ClawLego（macOS 桌面端）与 Lumi（iOS 手机端）均通过统一的 42Star 账号以无密码 6 位邮箱验证码登录。在桌面与手机使用同一邮箱登录，即可保持账号与订阅权益同步。</p>

          <h3>2. 系统要求是什么？</h3>
          <ul>
            <li><strong>ClawLego（桌面端）：</strong>支持 Apple Silicon（M 系列）及 Intel 芯片的 macOS；U 盘便携版可在不同 Mac 之间直接运行。下载页：<a href="https://clawlego.com/#download" target="_blank" rel="noopener noreferrer">clawlego.com/#download</a>。</li>
            <li><strong>Lumi（手机端）：</strong>运行 iOS 的 iPhone 设备（即将上架 Apple App Store）。</li>
          </ul>

          <h3>3. 如何申请早鸟邀请码、Pro 版或团队/企业席位？</h3>
          <p>请发邮件至 <a href="mailto:${SITE.email}?subject=42Star%20Early%20Access%20Inquiry">${SITE.email}</a> 说明您的使用场景或团队规模（Cyber-Self Pro 版 $19.90/月，Constellation 团队版 $500/月含最多 20 席），我们会尽快与您联系。</p>

          <h3>4. 如何管理账单、取消订阅或申请退款？</h3>
          <p>详见<a href="/refund/">退款与取消政策</a>或发邮件至 <a href="mailto:${SITE.email}">${SITE.email}</a>。通过 Apple App Store 购买的订阅请在 iOS 设置 → [您的姓名] → 订阅 中管理。</p>

          <h3>5. 如何删除 42Star 账号与数据？</h3>
          <p>本地 ClawLego 工作空间文件可直接从您的设备删除。如需永久删除 42Star 账号与服务器端数据，可在安装后的 Lumi iOS 应用内提交删除，或使用注册邮箱发信至 <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a>（标题注明 <strong>"Account Deletion Request"</strong>）。请注意：删除账号不会自动取消有效的 Apple App Store 订阅。完整说明详见<a href="/privacy/">隐私政策</a>。</p>
        `,
      },
      'zh-TW': {
        docTitle: '支援與聯絡 — 42Star AI, Inc.',
        kicker: '公司 · 支援',
        title: '支援與聯絡',
        metaType: 'support',
        body: `
          <p><strong>${SITE.legalName}</strong> 是一家於 2026 年 6 月 25 日在美國德拉瓦州註冊成立的軟體公司，專注打造本地優先的個人 AI Agent 產品——桌面端的 <strong>ClawLego</strong>（macOS）與行動端的 <strong>Lumi</strong>（iPhone / iOS）。</p>

          <div class="legal-grid">
            <div class="legal-kv">
              <div class="legal-kv-k">法定公司主體</div>
              <div class="legal-kv-v"><strong>${SITE.legalName}</strong><br />美國德拉瓦州公司（Delaware Corporation）</div>
            </div>
            <div class="legal-kv">
              <div class="legal-kv-k">註冊辦公地址</div>
              <div class="legal-kv-v">${SITE.address}</div>
            </div>
            <div class="legal-kv">
              <div class="legal-kv-k">支援、隱私與商務聯絡</div>
              <div class="legal-kv-v"><a href="mailto:${SITE.email}">${SITE.email}</a><br /><span style="color:var(--fg-mute); font-size:12px;">通常於 2 個工作日內回覆</span></div>
            </div>
          </div>

          <h2>常見問題（FAQ）</h2>

          <h3>1. ClawLego 與 Lumi 如何共用同一個帳號？</h3>
          <p>ClawLego（macOS 桌面端）與 Lumi（iOS 手機端）皆透過統一的 42Star 帳號以無密碼 6 位信箱驗證碼登入，使用同一信箱即可保持帳號與訂閱權益同步。</p>

          <h3>2. 系統需求是什麼？</h3>
          <ul>
            <li><strong>ClawLego（桌面端）：</strong>支援 Apple Silicon（M 系列）及 Intel 晶片之 macOS；隨身碟便攜版可跨 Mac 直接執行。下載頁：<a href="https://clawlego.com/#download" target="_blank" rel="noopener noreferrer">clawlego.com/#download</a>。</li>
            <li><strong>Lumi（手機端）：</strong>執行 iOS 之 iPhone 裝置（即將上架 Apple App Store）。</li>
          </ul>

          <h3>3. 如何申請早鳥邀請碼、Pro 版或團隊/企業席位？</h3>
          <p>請寄信至 <a href="mailto:${SITE.email}?subject=42Star%20Early%20Access%20Inquiry">${SITE.email}</a> 說明使用情境或團隊人數（Cyber-Self Pro 版 $19.90/月，Constellation 團隊版 $500/月含最多 20 席）。</p>

          <h3>4. 如何管理帳單、取消訂閱或申請退款？</h3>
          <p>詳見<a href="/refund/">退款與取消政策</a>或寄信至 <a href="mailto:${SITE.email}">${SITE.email}</a>。透過 Apple App Store 購買之訂閱請於 iOS 設定 → [您的姓名] → 訂閱項目 管理。</p>

          <h3>5. 如何刪除 42Star 帳號與資料？</h3>
          <p>本地 ClawLego 工作空間檔案可直接自裝置刪除。如需永久刪除 42Star 帳號與伺服器資料，可於 Lumi iOS 應用內提交刪除，或以註冊信箱寄信至 <a href="mailto:${SITE.email}?subject=Account%20Deletion%20Request">${SITE.email}</a>（主旨註明 <strong>"Account Deletion Request"</strong>）。刪除帳號不會自動取消有效的 Apple App Store 訂閱，詳情見<a href="/privacy/">隱私政策</a>。</p>
        `,
      },
    },

    '404': {
      'zh-CN': {
        docTitle: '页面未找到 — 42Star AI, Inc.',
        kicker: 'HTTP · 404',
        title: '页面未找到',
        metaType: 'support',
        body: `
          <p>您访问的页面在 <strong>42star.ai</strong> 上不存在。</p>
          <ul>
            <li><a href="/">返回 42Star AI 首页</a></li>
            <li><a href="/privacy/">隐私政策</a></li>
            <li><a href="/terms/">服务条款</a></li>
            <li><a href="/refund/">退款与取消政策</a></li>
            <li><a href="/support/">支持与联系</a></li>
          </ul>
        `,
      },
      'zh-TW': {
        docTitle: '找不到頁面 — 42Star AI, Inc.',
        kicker: 'HTTP · 404',
        title: '找不到頁面',
        metaType: 'support',
        body: `
          <p>您造訪的頁面在 <strong>42star.ai</strong> 上不存在。</p>
          <ul>
            <li><a href="/">返回 42Star AI 首頁</a></li>
            <li><a href="/privacy/">隱私政策</a></li>
            <li><a href="/terms/">服務條款</a></li>
            <li><a href="/refund/">退款與取消政策</a></li>
            <li><a href="/support/">支援與聯絡</a></li>
          </ul>
        `,
      },
    },
  };

  function getSavedLang() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === 'en' || v === 'zh-CN' || v === 'zh-TW') return v;
    } catch (e) {}
    return 'en';
  }

  function saveLang(v) {
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) {}
  }

  function boot() {
    const pageKey = document.body.getAttribute('data-legal-page');
    if (!pageKey || !PAGES[pageKey]) return;

    const elNav = document.getElementById('legal-nav');
    const elBack = document.getElementById('legal-back');
    const elKicker = document.getElementById('legal-kicker');
    const elTitle = document.getElementById('legal-title');
    const elMeta = document.getElementById('legal-meta');
    const elBody = document.getElementById('legal-body');
    const elFootCopy = document.getElementById('legal-foot-copy');
    const elFootLinks = document.getElementById('legal-foot-links');
    const elMount = document.getElementById('legal-lang-mount');

    // Snapshot original English DOM so switching back to "en" is lossless
    const enSnap = {
      docTitle: document.title,
      nav: elNav ? Array.from(elNav.querySelectorAll('a')).map(a => a.textContent) : [],
      back: elBack ? elBack.textContent : '',
      kicker: elKicker ? elKicker.textContent : '',
      title: elTitle ? elTitle.textContent : '',
      meta: elMeta ? elMeta.innerHTML : '',
      body: elBody ? elBody.innerHTML : '',
      footCopy: elFootCopy ? elFootCopy.textContent : '',
      footLinks: elFootLinks ? Array.from(elFootLinks.querySelectorAll('a')).map(a => a.textContent) : [],
    };

    const opts = [
      { v: 'en', l: 'EN' },
      { v: 'zh-CN', l: '简中' },
      { v: 'zh-TW', l: '繁中' },
    ];

    function renderSwitcher(activeLang) {
      if (!elMount) return;
      elMount.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'lang-switch';
      wrap.setAttribute('role', 'tablist');
      wrap.setAttribute('aria-label', 'Language');
      opts.forEach((o, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lang-opt' + (activeLang === o.v ? ' is-on' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(activeLang === o.v));
        btn.textContent = o.l;
        btn.addEventListener('click', () => apply(o.v, true));
        wrap.appendChild(btn);
        if (i < opts.length - 1) {
          const sep = document.createElement('span');
          sep.className = 'lang-sep';
          sep.textContent = '·';
          wrap.appendChild(sep);
        }
      });
      elMount.appendChild(wrap);
    }

    function apply(lang, persist) {
      if (persist) saveLang(lang);
      document.documentElement.lang = lang;
      renderSwitcher(lang);

      if (lang === 'en') {
        document.title = enSnap.docTitle;
        if (elNav) Array.from(elNav.querySelectorAll('a')).forEach((a, i) => { if (enSnap.nav[i]) a.textContent = enSnap.nav[i]; });
        if (elBack) elBack.textContent = enSnap.back;
        if (elKicker) elKicker.textContent = enSnap.kicker;
        if (elTitle) elTitle.textContent = enSnap.title;
        if (elMeta) elMeta.innerHTML = enSnap.meta;
        if (elBody) elBody.innerHTML = enSnap.body;
        if (elFootCopy) elFootCopy.textContent = enSnap.footCopy;
        if (elFootLinks) Array.from(elFootLinks.querySelectorAll('a')).forEach((a, i) => { if (enSnap.footLinks[i]) a.textContent = enSnap.footLinks[i]; });
        return;
      }

      const chrome = CHROME[lang];
      const page = PAGES[pageKey][lang];
      if (!chrome || !page) return;

      document.title = page.docTitle;
      if (elNav) Array.from(elNav.querySelectorAll('a')).forEach((a, i) => { if (chrome.nav[i]) a.textContent = chrome.nav[i]; });
      if (elBack) elBack.textContent = chrome.back;
      if (elKicker) elKicker.textContent = page.kicker;
      if (elTitle) elTitle.textContent = page.title;
      if (elMeta) {
        const items = page.metaType === 'support' ? chrome.supportMeta : chrome.policyMeta;
        elMeta.innerHTML = items.map(s => `<span>${s}</span>`).join('');
      }
      if (elBody) elBody.innerHTML = page.body;
      if (elFootCopy) elFootCopy.textContent = chrome.footCopy;
      if (elFootLinks) Array.from(elFootLinks.querySelectorAll('a')).forEach((a, i) => { if (chrome.footLinks[i]) a.textContent = chrome.footLinks[i]; });
    }

    apply(getSavedLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
