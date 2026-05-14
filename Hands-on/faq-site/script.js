// FAQデータ（日本語）
const faqData = [
  {
    category: '一般',
    items: [
      {
        question: 'Bobとは何ですか？',
        answer: 'BobはAIを活用したコーディング支援ツールで、コードの作成、既存コードのリファクタリング、さまざまなタスクの実行をサポートします。Bobの機能はカスタムモードや指示によって拡張できます。'
      },
      {
        question: 'Bobはどのように動作しますか？',
        answer: 'Bobは大規模言語モデル（LLM）を使用してリクエストを理解し、アクションに変換します。以下のことができます：\n\n- プロジェクト内のファイルの読み書き\n- ターミナルでのコマンド実行\n- インターネットの閲覧（有効な場合）\n- Model Context Protocol（MCP）を介した外部ツールの使用\n\nチャットインターフェースを通じてBobとやり取りし、指示を提供して提案されたアクションを確認・承認します。'
      },
      {
        question: 'Bobは何ができますか？',
        answer: 'Bobは以下のようなさまざまなコーディングタスクをサポートします：\n\n- 自然言語の説明からコードを生成\n- 既存コードのリファクタリング\n- バグの修正\n- ドキュメントの作成\n- コードの説明\n- コードベースに関する質問への回答\n- 反復的なタスクの自動化\n- 新しいファイルやプロジェクトの作成'
      },
      {
        question: 'Bobで処理できないデータ型はありますか？',
        answer: '以下のデータ型はBobで処理しないでください：\n\n- SPI（機密個人情報）\n- 個人健康情報（PHI）\n- 輸出規制対象（ITAR、APPなど）\n- 規制対象の金融データ（銀行番号、PAN、非公開の金融データ）'
      },
      {
        question: 'Bobを使用する際のリスクは何ですか？',
        answer: 'Bobは強力なツールですが、責任を持って使用することが重要です。以下の点に注意してください：\n\n- **Bobは間違いを犯す可能性があります。** 承認する前に、Bobが提案した変更を必ず慎重に確認してください。\n- **Bobはコマンドを実行できます。** 特に自動承認を使用している場合は、Bobにコマンドの実行を依頼する際は注意してください。'
      }
    ]
  },
  {
    category: '使い方',
    items: [
      {
        question: '新しいタスクを開始するには？',
        answer: 'Bobパネルを開き、チャットボックスにタスクを入力します。Bobに何をしてほしいかを明確かつ具体的に伝えてください。'
      },
      {
        question: 'モード間を切り替えるには？',
        answer: 'チャット入力エリアのドロップダウンメニューを使用して別のモードを選択するか、`/`コマンドを使用して特定のモードに切り替えます。'
      },
      {
        question: 'ツールとは何ですか？どのように使用しますか？',
        answer: 'ツールはBobがシステムとやり取りする方法です。Bobはタスクを完了するために適切なツールを自動的に選択して使用します。ツールを直接呼び出す必要はありません。各ツールの使用について承認または拒否を求められます。'
      },
      {
        question: 'コンテキストメンションとは何ですか？',
        answer: 'コンテキストメンションは、ファイル、フォルダ、問題など、プロジェクトに関する特定の情報をBobに提供する方法です。`@`記号の後に言及したい項目を入力します（例：`@/src/file.ts`、`@problems`）。'
      },
      {
        question: 'Bobはターミナルでコマンドを実行できますか？',
        answer: 'はい、Bobはコマンドを実行できます。コマンドの自動承認を有効にしていない限り、各コマンドの承認を求められます。コマンドの自動承認には十分注意してください。'
      },
      {
        question: 'Bobにフィードバックを提供するには？',
        answer: 'Bobが提案したアクションを承認または拒否することでフィードバックを提供できます。フィードバックフィールドを使用して追加のフィードバックを提供することもできます。'
      },
      {
        question: 'Bobの動作をカスタマイズできますか？',
        answer: 'はい、Bobはいくつかの方法でカスタマイズできます：\n\n- **カスタム指示：** すべてのモードに適用される一般的な指示、またはモード固有の指示を提供します。\n- **カスタムモード：** カスタマイズされたプロンプトといくつかのツール権限を持つ独自のモードを作成します。\n- **Bobルール：** プロジェクトのルートにある`.bob/rules/`フォルダにマークダウンルールファイルを作成して、追加のガイドラインを提供します。\n- **設定：** 自動承認、差分編集など、さまざまな設定を調整します。'
      },
      {
        question: 'Bobには自動承認設定がありますか？',
        answer: 'はい、Bobには有効にするとアクションを自動的に承認するいくつかの設定があります。'
      }
    ]
  },
  {
    category: '高度な機能',
    items: [
      {
        question: 'MCP（Model Context Protocol）とは何ですか？',
        answer: 'MCPは、Bobが外部サーバーと通信できるようにするプロトコルで、カスタムツールやリソースで機能を拡張します。'
      },
      {
        question: '独自のMCPサーバーを作成できますか？',
        answer: 'はい、独自のMCPサーバーを作成して、Bobにカスタム機能を追加できます。'
      }
    ]
  },
  {
    category: 'トラブルシューティング',
    items: [
      {
        question: 'Bobが応答しません。どうすればよいですか？',
        answer: '以下を確認してください：\n\n- APIキーが正しく、有効期限が切れていないことを確認してください。\n- インターネット接続を確認してください。\n- VS Codeを再起動してみてください。'
      },
      {
        question: 'Bobが望まない変更を加えました。元に戻すには？',
        answer: 'BobはVS Codeの組み込みファイル編集機能を使用します。標準の「元に戻す」コマンド（Ctrl/Cmd + Z）を使用して変更を元に戻すことができます。チェックポイントを使用してファイルに加えられた変更を元に戻すこともできます。'
      }
    ]
  }
];

// DOM要素の生成
function createFAQElement(item) {
  const faqItem = document.createElement('div');
  faqItem.className = 'faq-item';
  
  const question = document.createElement('button');
  question.className = 'faq-question';
  question.innerHTML = `
    <span>${item.question}</span>
    <span class="icon">▼</span>
  `;
  
  const answer = document.createElement('div');
  answer.className = 'faq-answer';
  
  // 改行を<br>タグに変換
  const formattedAnswer = item.answer.replace(/\n/g, '<br>');
  answer.innerHTML = `<p>${formattedAnswer}</p>`;
  
  faqItem.appendChild(question);
  faqItem.appendChild(answer);
  
  return faqItem;
}

// FAQの描画
function renderFAQ() {
  const container = document.getElementById('faq-container');
  
  faqData.forEach(category => {
    const section = document.createElement('section');
    section.className = 'faq-category';
    
    const heading = document.createElement('h2');
    heading.textContent = category.category;
    section.appendChild(heading);
    
    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'faq-items';
    
    category.items.forEach(item => {
      const faqElement = createFAQElement(item);
      itemsContainer.appendChild(faqElement);
    });
    
    section.appendChild(itemsContainer);
    container.appendChild(section);
  });
}

// アコーディオンの切り替え
function toggleAccordion(button) {
  const item = button.parentElement;
  const isActive = item.classList.contains('active');
  
  // 現在のアイテムを切り替え
  if (isActive) {
    item.classList.remove('active');
  } else {
    item.classList.add('active');
  }
}

// イベントリスナーの登録
function attachEventListeners() {
  const questions = document.querySelectorAll('.faq-question');
  questions.forEach(question => {
    question.addEventListener('click', function() {
      toggleAccordion(this);
    });
  });
}

// テーマ切り替え機能
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');
  
  // ローカルストレージからテーマ設定を読み込む
  const savedTheme = localStorage.getItem('theme');
  
  // 初期テーマの設定
  if (savedTheme) {
    document.body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);
  } else {
    // 保存されたテーマがない場合、システム設定を確認
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      updateThemeIcon('dark-theme');
    }
  }
  
  // テーマ切り替えボタンのクリックイベント
  themeToggle.addEventListener('click', function() {
    const isDark = document.body.classList.contains('dark-theme');
    
    if (isDark) {
      // ダーク → ライト
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light-theme');
      updateThemeIcon('light-theme');
    } else {
      // ライト → ダーク
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark-theme');
      updateThemeIcon('dark-theme');
    }
  });
  
  // アイコンを更新する関数
  function updateThemeIcon(theme) {
    if (theme === 'dark-theme') {
      themeIcon.textContent = '☀️';
      themeToggle.setAttribute('aria-label', 'ライトテーマに切り替え');
    } else {
      themeIcon.textContent = '🌙';
      themeToggle.setAttribute('aria-label', 'ダークテーマに切り替え');
    }
  }
}

// 初期化
document.addEventListener('DOMContentLoaded', function() {
  renderFAQ();
  attachEventListeners();
  initThemeToggle();
});

// Made with Bob
