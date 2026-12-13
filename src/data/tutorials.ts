// End-to-end tutorials. Each walks a real workflow using the actual pack:
// commands map to skills exactly as in the agent-skills repo, and every step
// is runnable in Claude Code, Codex, or any agent. No em dashes.

export interface Step {
  n: string;
  title: string;
  /** Claude Code slash command, if the step maps to one. */
  command?: string;
  /** Skill slug this step exercises (links to the catalog). */
  skill?: string;
  /** Copyable, tool-neutral prompt that works in any agent. */
  prompt: string;
  /** What the agent does and what you will see. */
  does: string;
  /** Why this step matters: the value of the skill. */
  why: string;
  /** How to know the step is done before moving on. */
  checkpoint?: string;
  /** Optional "faster path" note, e.g. using /build auto to skip the per-slice stepping. */
  tip?: string;
}

export interface Tutorial {
  slug: string;
  order: number;
  level: string;
  title: string;
  scenario: string;
  summary: string;
  time: string;
  difficulty: string;
  hue: number;
  /** Existing diagram reused as the header visual. */
  diagram: string;
  intro: string;
  prereqs: string[];
  steps: Step[];
  outcome: string;
  /** skill -> what it bought you, for the closing recap. */
  recap: { skill: string; got: string }[];
}

export const tutorials: Tutorial[] = [
  {
    slug: 'new-app',
    order: 1,
    level: '教程 01',
    title: '从空目录开始构建一个新应用',
    scenario: '全新项目 (Greenfield)',
    summary:
      '使用本技能包驱动研发全生命周期的每个阶段, 将一个空目录一步步打造成经过测试、审查且可随时上线的应用. 示例是一个基于浏览器、数据存入 localStorage 的习惯打卡器, 全程本地运行, 无需数据库.',
    time: '30 到 45 分钟',
    difficulty: '入门',
    hue: 205,
    diagram: 'lifecycle',
    intro:
      '你将构建一个轻量级的习惯追踪应用: 添加每日习惯、勾选完成状态, 并观察连续打卡记录 (streak) 不断增长. 它完全运行在浏览器中并将数据保存在 localStorage, 因此不需要配置数据库或后端. 你无需亲自手写代码, 而是依次引导 agent 走过 Define、Plan、Build、Verify、Review 和 Ship 六个阶段. 在规格阶段提示选择技术栈时, 你可以任选其一, 哪怕只是纯 HTML、CSS 和 JS. 本教程的目标是让你切身感受每个 skill 带来的实际价值.',
    prereqs: [
      '已安装技能包: npx skills add addyosmani/agent-skills',
      '在 Claude Code 或 Codex 中打开一个空目录',
      '一个浏览器和任意你喜欢的 Web 技术栈, 哪怕是纯 HTML、CSS 和 JS',
    ],
    steps: [
      {
        n: '1',
        title: '在写代码前对想法做压力测试',
        command: '/spec',
        skill: 'interview-me',
        prompt:
          '针对我想做的习惯打卡器对我进行访谈. 每次只问一个问题, 直到你对我真正想要的功能有大约 95% 的把握再停止. 内容需涵盖要追踪哪些习惯、按日还是按周、连续打卡 (streak) 如何计算、漏打一天会怎样, 以及数据仅保存在当前设备.',
        does: 'Agent 每次只聚焦问一个问题, 在意图完全明确前拒绝开始写代码.',
        why: '习惯打卡器看似简单, 一旦遇到边界情况就会露馅: 怎样才算一次有效连续打卡、漏掉一天如何处理、跨时区怎么算、数据是否只存本地. 现在多问几个问题, 能省下后续推倒重来的工夫.',
        checkpoint: '你得到了一段精炼的一段式描述, 清楚界定了究竟要构建什么.',
      },
      {
        n: '2',
        title: '编写规格文档 (Spec)',
        command: '/spec',
        skill: 'spec-driven-development',
        prompt:
          '请遵循 spec-driven-development skill. 为这个习惯打卡器编写一份 SPEC.md, 涵盖项目目标、localStorage 数据模型、核心界面与状态、连续打卡计算规则、测试策略以及明确的非目标 (non-goals).',
        does: 'Agent 会生成一份覆盖目标、数据结构、界面、打卡规则、测试和边界范围的 SPEC.md.',
        why: '你只需花两分钟评审一份简短计划, 而不必事后在 2,000 行生成的代码里苦苦追查设计决策. 在任何 UI 动工之前, 数据模型和连续打卡规则正是你最需要提前钉死的.',
        checkpoint: 'SPEC.md 已生成且你认可其中的内容. 如有异议直接修改即可.',
      },
      {
        n: '3',
        title: '拆分为小而有序的任务',
        command: '/plan',
        skill: 'planning-and-task-breakdown',
        prompt:
          '请遵循 planning-and-task-breakdown skill. 将 SPEC.md 拆解为带有验收标准和依赖顺序的小型可验证任务: 添加习惯、标记当日完成、计算连续打卡天数、展示统计数据、持久化到 localStorage. 将任务写入 tasks/plan.md.',
        does: 'Agent 将规格拆分为相互独立、可单独交付的小切片任务, 每个任务都有清晰的完成标准.',
        why: '小任务才是真正可验证的工作单元, 它能防止 agent 一次性吐出一大坨让你根本没法审查的代码.',
        checkpoint: 'tasks/plan.md 中列出的每一项任务都小到可以一鼓作气完成.',
      },
      {
        n: '4',
        title: '以测试优先方式构建第一个切片',
        command: '/build',
        skill: 'test-driven-development',
        prompt:
          '请遵循 incremental-implementation 和 test-driven-development. 实现第一个任务: 根据已完成日期列表计算连续打卡天数. 先编写失败测试, 覆盖边界场景 (漏打一天、今天尚未完成), 使其通过后再提交.',
        does: 'Agent 先为连续打卡逻辑写一个失败的测试, 接着编写刚好够用的代码使测试通过, 运行验证后独立提交该切片.',
        why: '连续打卡的时间计算最容易藏 Bug, 最适合用测试驱动来写. 每个切片都独立经过测试和提交, 万一改坏了随时一键 revert.',
        checkpoint: '连续打卡相关测试全部变绿, 且该切片已完成 commit.',
        tip: '觉得一次推进一个切片太慢? 可以改用 /build auto, 在一次批准后自动跑完整份计划. 你只需批准一次计划, 它就会按任务逐一推进, 依然坚持测试驱动并按任务提交, 仅在失败或高风险步骤时暂停. 完成后在下面的 Verify 阶段汇合即可.',
      },
      {
        n: '5',
        title: '先设计存储契约, 再构建 UI',
        skill: 'api-and-interface-design',
        prompt:
          '先设计 localStorage 模块契约: 读取、保存、数据 Schema, 以及存储数据缺失或来自旧版本时的处理方式. 然后构建一个极简且符合无障碍规范的 UI: 习惯列表、标记今日完成的入口, 以及连续打卡展示. 保持生产级水准.',
        does: 'api-and-interface-design 和 frontend-ui-engineering 两个 skill 会在对应任务中自动激活.',
        why: '清晰的存储契约能把持久化逻辑从 UI 中解耦出来, 而符合 WCAG 标准的组件往往是 agent 最容易偷工减料的地方. 这些 skill 帮你守住质量底线, 让界面远离廉价的 AI 生成感.',
        checkpoint: '你可以在浏览器中添加习惯、标记完成, 且连续打卡数随之更新.',
      },
      {
        n: '6',
        title: '用真实运行时数据证明功能正常',
        command: '/test',
        skill: 'browser-testing-with-devtools',
        prompt:
          '运行完整测试套件. 然后在真实浏览器中验证: 标记一个习惯为已完成, 确认 DOM 中的连续打卡数已更新, 刷新页面后确认数据仍持久化在 localStorage 中. 如果配置了 Chrome DevTools MCP, browser-testing-with-devtools 会为你抓取 DOM 与网络状态; 若未配置, 请手动点击走查一遍.',
        does: 'Agent 会运行测试套件; 若已配置 Chrome DevTools MCP, 还会抓取浏览器实测证据, 否则引导你手动核验.',
        why: '"看起来没问题" 永远不够. 你需要亲眼看到打卡数更新且刷新后数据仍在的实证. 当 MCP 可用时, browser-testing-with-devtools 会自动帮你完成这项取证.',
        checkpoint: '测试套件全部通过, 且你亲眼确认习惯数据在刷新页面后依然保留.',
      },
      {
        n: '7',
        title: '在宣告完成前进行全面审查',
        command: '/review',
        skill: 'security-and-hardening',
        prompt:
          '请遵循 code-review-and-quality 的五个维度进行审查, 然后运行 security-and-hardening, 重点检查如何安全渲染用户输入的习惯名称 (防止 XSS), 以及如何校验从 localStorage 读取的数据 (该来源不可信, 可能被篡改或损坏).',
        does: 'Agent 从正确性、可读性、架构、安全性和性能五个维度展开审查, 并针对用户输入和本地存储数据进行安全加固.',
        why: '渲染到页面上的习惯名称属于用户输入, 是典型的 XSS 隐患点; 而 localStorage 同样是不可信边界. 这一步能在用户踩坑前把两类问题一网打尽.',
        checkpoint: '审查发现的问题已全部修复, 名称经过安全转义, 异常的本地存储数据不会导致应用崩溃.',
      },
      {
        n: '8',
        title: '带着放行/阻断结论 (go/no-go) 上线',
        command: '/ship',
        skill: 'shipping-and-launch',
        prompt:
          '请遵循 shipping-and-launch skill. 生成一份上线前检查清单, 将一种新的习惯类型置于 feature flag 之后, 规划部署到任意静态托管平台, 并写出回滚步骤. 最后给出你的 go 或 no-go 建议.',
        does: 'Agent 执行上线前检查清单, 配置开关与带回滚方案的静态部署计划, 并给出坦诚的放行评估.',
        why: '发布上线是一次严谨的工程决策, 而不是凭感觉. 哪怕只是一个静态应用, 也配得上一份检查清单、一个可逆开关和一条回滚路径, 最终由你拍板.',
        checkpoint: '你拿到了一份明确的 go/no-go 评估以及一套可信赖的回滚方案.',
      },
    ],
    outcome:
      '一个可正常运行、经过测试与审查、完全在浏览器中运行并记住打卡记录的习惯追踪器, 连同保障其安全可靠的工程产物: SPEC.md、任务计划、测试套件以及上线检查清单. 你在每个阶段只需评审一次关键决策, 而非在最后面对一堵密不透风的代码墙.',
    recap: [
      { skill: 'spec-driven-development', got: '一份几分钟就能评审完的清晰计划' },
      { skill: 'planning-and-task-breakdown', got: '可独立验证的任务单元, 而非一团代码' },
      { skill: 'test-driven-development', got: '经测试证明无误的连续打卡计算逻辑' },
      { skill: 'security-and-hardening', got: '在用户之前拦截了 XSS 与异常存储数据问题' },
      { skill: 'shipping-and-launch', got: '一次有检查清单兜底、可随时回滚的发布' },
    ],
  },
  {
    slug: 'existing-app',
    order: 2,
    level: '教程 02',
    title: '向非你编写的代码库添加新功能',
    scenario: '存量项目 (Brownfield)',
    summary:
      '最贴近真实工作的场景: 向已有应用安全地添加新特性. 先让 agent 熟悉代码库上下文, 贴合现有模式编写规格, 在陌生代码中严密验证, 并通过开关灰度上线. 示例: 为 API 添加限流 (rate limiting).',
    time: '40 到 60 分钟',
    difficulty: '进阶',
    hue: 40,
    diagram: 'solo-workflow',
    intro:
      '你可以带上自己的项目仓库, 或克隆任意一个喜欢的开源应用. 本示例以向既有 API 接口添加限流为例, 但整套流程适用于任何存量系统的任意功能改造. 存量项目最容易被 agent 改坏, 因此本教程把重点放在上下文对齐、严格验证与可逆性上.',
    prereqs: [
      '已安装技能包: npx skills add addyosmani/agent-skills',
      '在 Claude Code 或 Codex 中打开一个自带测试套件的现有仓库',
      '脑海中有一个真实要改的功能 (示例: 为单个接口添加限流)',
    ],
    steps: [
      {
        n: '1',
        title: '让 agent 预先掌握代码库脉络',
        skill: 'context-engineering',
        prompt:
          '请遵循 context-engineering skill. 通读当前仓库并编写一份简短的规则文件 (CLAUDE.md 或 AGENTS.md), 提炼它的工程约定: 目录结构、代码模式、测试命令, 以及新人最容易踩坑的地方.',
        does: 'Agent 巡检整个仓库, 将项目约定记录在未来每次会话都会自动读取的文件中.',
        why: 'Agent 每次开启新会话都是冷启动, 遇到空白就容易自信地瞎猜. 把约定写下来一次, 就能阻止它每次从零重新摸索, 或自创项目里根本不用的写法.',
        checkpoint: '生成了一份贴合仓库真实运作方式的规则文件.',
      },
      {
        n: '2',
        title: '让实现方案立足真实官方文档',
        skill: 'source-driven-development',
        prompt:
          '请遵循 source-driven-development. 针对在当前技术栈中引入限流功能, 对照正在使用的框架与依赖库的官方文档核验方案, 标注引用来源, 并指出任何未能确认的部分.',
        does: 'Agent 主动查阅框架文档而非凭记忆套模式, 并附带引用来源.',
        why: '存量技术栈往往锁定了特定版本. 基于一手文档做决策, 能防止 agent 误用过时或错误的 API 写法.',
        checkpoint: '拟定的方案附带了可供你直接点开核验的文档引用.',
      },
      {
        n: '3',
        title: '贴合既有模式编写功能规格',
        command: '/spec',
        skill: 'spec-driven-development',
        prompt:
          '请遵循 spec-driven-development, 但范围限定在当前已有系统内的一次增量改动. 为单个接口的限流功能编写规格: 挂载点位置、配置方式、阈值规则、错误响应格式, 以及绝对不能改动的部分.',
        does: 'Agent 写出一份契合现有架构的聚焦型规格, 而不是推倒重来的全新设计.',
        why: '此时的规格描述的是对一个运行中系统的改造, 包含绝不能打破的不变量 (invariants). 你可以在动工前就审定这一决策.',
        checkpoint: '得到一份明确标出集成接入点与非目标范围的简短规格.',
      },
      {
        n: '4',
        title: '在触碰生产代码前先质疑计划',
        skill: 'doubt-driven-development',
        prompt:
          '对这份计划应用 doubt-driven-development. 在全新上下文中, 逐条提取关于现有代码行为的非平凡假设, 对照真实源码逐一尝试证伪, 并完成核对对齐.',
        does: '通过一轮保持怀疑态度的复核, 在任何改动落地前重新校验计划对现有代码的假设.',
        why: '在非自己编写的代码里, 一个看似自信的错误假设现在抓出来几乎零成本, 漏到线上再排查则代价高昂.',
        checkpoint: '关于系统现有行为的所有假设均已对照源码核实.',
      },
      {
        n: '5',
        title: '先锁定现有行为, 再分切片构建',
        command: '/build',
        skill: 'incremental-implementation',
        prompt:
          '请遵循 incremental-implementation 和 test-driven-development. 先补充特征测试 (characterization tests) 锁定该接口当前的行为表现, 再通过精简、独立提交的切片在 feature flag 之后接入限流逻辑.',
        does: 'Agent 先用测试锁死现有行为, 再把新特性藏在开关后面增量落地.',
        why: '特征测试让变更产生的影响清晰可测, 而开关让发布随时可逆. 你改动的是其他人正在依赖的系统, 这两点缺一不可.',
        checkpoint: '旧行为已被测试锁定, 新功能默认处于开关关闭状态.',
        tip: '步骤停顿太频繁? 使用 /build auto 可在一次批准后自动完成剩余任务, 遇到失败和高风险步骤仍会暂停. 在非自己编写的代码中, 建议对高风险任务保留人工单步把关, 把常规任务交给 /build auto 一键扫尾.',
      },
      {
        n: '6',
        title: '一旦报错, 直击根因',
        skill: 'debugging-and-error-recovery',
        prompt:
          '改动后有一个测试失败了. 请遵循 debugging-and-error-recovery: 复现问题、定位范围、缩减为最小失败用例、修复根因, 并补上一道防止回归的测试防线.',
        does: 'Agent 执行系统化的问题分诊, 而不是盲猜补丁.',
        why: '存量系统的 Bug 往往藏在犄角旮旯. 严谨的 "复现-定位-缩减-修复-防护" 闭环远胜过碰运气式试错.',
        checkpoint: '真正弄清了失败根因并加上了回归防线, 而非仅仅糊弄到测试通过.',
      },
      {
        n: '7',
        title: '以 "系统演进变更" 的视角审查代码',
        command: '/review',
        skill: 'code-review-and-quality',
        prompt:
          '请遵循 code-review-and-quality. 将变更体量控制在 ~100 行左右, 检查是否符合既有代码风格与模式, 并针对新增的限流逻辑与错误路径运行 security-and-hardening.',
        does: 'Agent 审查 diff 的正确性与上下文契合度, 并加固新增的暴露面.',
        why: '存量项目的审查标准是 "这次改动是否改善了系统并遵循其既有约定", 而不是 "如果由我从头写会怎么写".',
        checkpoint: '变更体量精简、风格契合代码库且已完成安全加固.',
      },
      {
        n: '8',
        title: '通过开关灰度放量',
        command: '/ship',
        skill: 'shipping-and-launch',
        prompt:
          '请遵循 shipping-and-launch. 规划基于 feature flag 的分阶段灰度发布方案, 补充限流器所需的监控指标, 并写出回滚预案. 最后给出 go 或 no-go 建议.',
        does: 'Agent 制定带监控与清晰回滚路径的渐进式上线计划, 并给出放行评估.',
        why: '先对一小部分流量开启开关, 观察监控信号, 发现异常瞬间关闭. 这才是修改生产系统时无需提心吊胆的正确姿势.',
        checkpoint: '一份包含监控方案和一键回滚手段的灰度发布计划.',
      },
    ],
    outcome:
      '一个顺利合入陌生系统的新功能: 既有行为已被测试钉死, 变更小巧且随时可逆, 上线过程全程可观测. 这套流程可直接复用于任何存量项目的任何功能开发.',
    recap: [
      { skill: 'context-engineering', got: '让 agent 不再瞎猜项目规范' },
      { skill: 'doubt-driven-development', got: '在进生产环境前抓出了错误假设' },
      { skill: 'incremental-implementation', got: '小粒度、带开关且可逆的代码变更' },
      { skill: 'debugging-and-error-recovery', got: '直击根因, 而非把失败测试糊弄过去' },
      { skill: 'shipping-and-launch', got: '可随时一键关停的灰度发布方案' },
    ],
  },
  {
    slug: 'loop-engineering',
    order: 3,
    level: '教程 03',
    title: '将 Skills 编排进自动化循环',
    scenario: '循环工程 (Loop engineering)',
    summary:
      '把 skills 封装进一个小型、安全的自动化循环: 一个每晚运行的任务, 每次只修复一处问题、完成验证, 并提一个简短的 PR 等你批准. Skills 充当内循环的验证内核, 而你牢牢掌控外循环.',
    time: '30 到 45 分钟',
    difficulty: '高阶',
    hue: 145,
    diagram: 'inner-outer-loop',
    intro:
      '本教程将带你搭建一座最小但诚实的 "软件工厂": 一个在你熟睡时持续打磨代码库、并在清晨向你呈上改动等待签字放行的自动化循环. 它与探讨理论的《循环工程指南》相配套, 在这里你会亲手落出一个具体实例. 请刻意把范围收得很窄, 因为只有当校验既廉价又难以作弊时, 循环才配得上无人值守的自治权.',
    prereqs: [
      '已安装技能包, 且建议先完成教程 01 或 02 以熟悉基本流程',
      '一个拥有快速、可靠测试套件和 Linter 的仓库',
      '一种定时调度执行方式: Claude Code 的 /loop、GitHub Actions cron 或 Codex Automations',
    ],
    steps: [
      {
        n: '1',
        title: '挑选适合 "黑灯运行" 的任务',
        skill: 'code-simplification',
        prompt:
          '帮我挑选一个窄范围、高频出现且难以伪造验证的自动化改进项: 例如每次运行只修复一处特定的 lint 违规, 或移除一个多余的可选 prop. 必须能通过非绿即红的自动化检查来判定完成.',
        does: '你和 agent 共同选定一个可由机器证明 "已完成" 的改动, 而非全靠主观口头宣称.',
        why: '背压机制 (Back pressure): 只自动化那些验证成本低且结果可靠的任务. 拥有低成本的真值判定器 (oracle), 你才敢放心离开. 关于哪些地方必须 "亮灯人工值守", 可参阅《循环工程指南》.',
        checkpoint: '选定了一个微小任务, 并配有通过/失败的硬性判定标准 (测试 + Lint).',
      },
      {
        n: '2',
        title: '定义执行者 (Maker)',
        command: '/build',
        skill: 'incremental-implementation',
        prompt:
          '为 "maker" agent 编写一段简短指令: 找到目标模式的一个实例, 遵循 incremental-implementation 和 test-driven-development 修复它, 运行测试与 linter, 仅当两者全部通过时才执行提交.',
        does: '你将内循环的执行工人固化为一段可重复运行的指令 (一段 Prompt 或一个 SKILL.md).',
        why: 'Maker 只反复干一件事: 收集上下文、动手修改、校验、提交. 把它写下来一次, 就能把一次性操作变成可持续的循环.',
        checkpoint: '得到一份明确约定 "测试和 lint 未全绿即停止" 的 maker 指令.',
      },
      {
        n: '3',
        title: '接入独立的核验者 (Checker)',
        skill: 'code-review-and-quality',
        prompt:
          '编写一个 "checker" agent, 依据一份简短评分细则并用 code-review-and-quality 审查 maker 产出的 diff, 一旦发现超出目标模式范围或改动超过几行代码, 直接打回.',
        does: '由第二个带有独立指令的 agent, 对 maker 产出的工作成果进行打分把关.',
        why: '写代码的模型给自己批改作业总是过于宽容. 引入独立的 checker 是你能信任无人值守运行的唯一底气. 这正是 /ship 所采用的分离原则.',
        checkpoint: '得到一个能依据自身独立准则说 "不" 的 checker.',
      },
      {
        n: '4',
        title: '用真实停止条件包裹循环',
        prompt:
          '将其配置为按计划定时运行, 并设置可验证的停止条件. 在 Claude Code 中可使用 /loop 或设定如 "tests and lint are clean" 般的 run-until-done /goal; 在 Codex 中则使用 Automation. 每次运行仅处理一处修复.',
        does: '由宿主运行环境原语 (Claude Code 的 /loop 或 /goal, 或 Codex Automation) 按周期驱动 maker 与 checker.',
        why: '循环调度原语属于你的运行宿主, 而非本技能包本身. 宿主负责驱动 skills 运转, 且由独立模型而非 maker 自己来裁决任务何时算完成.',
        checkpoint: '循环完整跑通了至少一轮端到端的 maker -> checker 流程.',
      },
      {
        n: '5',
        title: '为循环赋予持久记忆',
        prompt:
          '添加一个状态文件 (进度 markdown 文件或追踪清单), 每次运行都在其中记录改动了什么以及还剩什么, 以便明天的运行能断点续接, 而不是原地打转.',
        does: '循环把每一次的操作记录持久化到磁盘, 独立于单次会话之外.',
        why: '模型在两次运行之间会遗忘一切. 状态文件就是支撑循环从上次停下的地方继续前进的脊梁.',
        checkpoint: '每次运行都能正确读取并更新该状态文件.',
      },
      {
        n: '6',
        title: '让循环向你呈交实证',
        skill: 'git-workflow-and-versioning',
        prompt:
          '让循环创建一个小型 Pull Request, 附上 diff、通过的测试与 lint 输出, 以及一句话改动说明. 任何它无法自行验证的内容都应留给我处理, 绝不擅自合并.',
        does: '每次成功运行都会产出一个简短、易于审查的 PR; 任何存疑的情况都会升级交给你, 而非直接上线.',
        why: '这就是内循环与外循环之间的边界. 跨越边界传递的是客观证据: diff、全绿检查结果与改动理由, 最终裁决权在你.',
        checkpoint: '你早上醒来看到一个一分钟内就能读完的小 PR.',
      },
      {
        n: '7',
        title: '牢牢掌控外循环',
        prompt:
          '审查循环提交的 PR. 做出决策: 合并、调整方向或关停循环. 然后划定代码库中哪些核心区域绝不允许黑灯自动修改 (鉴权、计费、公共 API), 将它们严格保留在人工审查范围内.',
        does: '你审阅实证、拍板决策, 并划定循环获准活动的边界.',
        why: 'Agent 产出代码的速度远超你的审查速度, 因此你的判断力才是真正的稀缺资源. 你始终把持着约束设定、抽样检查、审计与最终归属的外循环. 循环无法替你承担后果, 但你必须承担.',
        checkpoint: '你成功合并了一个由循环生成、且你愿意为其签字背书的改动.',
      },
    ],
    outcome:
      '一座精巧而诚实的软件工厂: 一个定时运转的 maker-checker 循环持续优化代码库, 并向你递交简短 PR 等待批复, 同时把高风险模块稳稳留在人工审查之内. 你的自动化边界, 永远只应延伸到自动化验证能够覆盖的半径.',
    recap: [
      { skill: 'test-driven-development', got: '循环赖以运转的非绿即红真值判定器' },
      { skill: 'incremental-implementation', got: 'Maker 每次运行交付的小而安全的修复' },
      { skill: 'code-review-and-quality', got: '独立于 maker 之外的把关 checker' },
      { skill: 'git-workflow-and-versioning', got: '作为你最终审批依据的精简 PR' },
    ],
  },
];

export function getTutorial(slug: string) {
  return tutorials.find((t) => t.slug === slug);
}

export const RUN_MODES = [
  { tool: 'Claude Code', how: '输入斜杠命令, 例如 /spec. 各个 skill 也会根据上下文自动激活.' },
  { tool: 'Codex', how: '按名称调用 skill, 例如 @spec-driven-development, 或直接粘贴对应的 Prompt.' },
  { tool: '任意 Agent', how: '直接粘贴对应步骤的 Prompt. 其中已写明需要遵循的 skill, 无需斜杠命令.' },
];
