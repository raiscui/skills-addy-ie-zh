// Skill catalog - generated from the agent-skills repository.
// Source: https://github.com/addyosmani/agent-skills

export type PhaseId =
  | 'meta'
  | 'define'
  | 'plan'
  | 'build'
  | 'verify'
  | 'review'
  | 'ship';

export interface Phase {
  id: PhaseId;
  label: string;
  short: string;
  order: number;
  /** Hue used for muted accenting. */
  hue: number;
  blurb: string;
  command?: string;
}

export const phases: Phase[] = [
  {
    id: 'meta',
    label: '元技能',
    short: '元技能',
    order: 0,
    hue: 220,
    blurb: '将任务路由到合适的 skill, 并设定通用协作规则.',
  },
  {
    id: 'define',
    label: '定义',
    short: '定义',
    order: 1,
    hue: 205,
    blurb: '在写下第一行代码前, 先明确要构建什么.',
    command: '/spec',
  },
  {
    id: 'plan',
    label: '规划',
    short: '规划',
    order: 2,
    hue: 255,
    blurb: '将规格拆解为小而可验证的有序任务.',
    command: '/plan',
  },
  {
    id: 'build',
    label: '构建',
    short: '构建',
    order: 3,
    hue: 175,
    blurb: '以精简、经测试的纵向切片方式编写代码.',
    command: '/build',
  },
  {
    id: 'verify',
    label: '验证',
    short: '验证',
    order: 4,
    hue: 40,
    blurb: '用真实的运行时证据证明功能正常.',
    command: '/test',
  },
  {
    id: 'review',
    label: '审查',
    short: '审查',
    order: 5,
    hue: 340,
    blurb: '合并前的质量、安全与性能门禁.',
    command: '/review',
  },
  {
    id: 'ship',
    label: '发布',
    short: '发布',
    order: 6,
    hue: 145,
    blurb: '自信发布: 灰度推进、快速回滚、持续观测.',
    command: '/ship',
  },
];

export const phaseMap: Record<PhaseId, Phase> = Object.fromEntries(
  phases.map((p) => [p.id, p]),
) as Record<PhaseId, Phase>;

export interface Skill {
  slug: string;
  name: string;
  phase: PhaseId;
  /** Short punchy summary for cards. */
  summary: string;
  /** One-line "use when" trigger. */
  useWhen: string;
  /** Full description from SKILL.md frontmatter. */
  description: string;
  /** Filter tags. */
  tags: string[];
  /** Slash command that activates this skill, if any. */
  command?: string;
  /** Marks a headline skill worth featuring. */
  featured?: boolean;
}

export const skills: Skill[] = [
  {
    slug: 'using-agent-skills',
    name: 'using-agent-skills',
    phase: 'meta',
    summary: '将传入任务映射到合适的 skill, 并定义通用操作规范.',
    useWhen: '开启新会话或判断当前适用哪个 skill 时.',
    description:
      '发现并调用 agent skills. 这是统筹所有其他 skill 如何被发现和调用的元技能 (meta-skill) - 优先加载它, 即可将每项任务路由至正确的工作流.',
    tags: ['路由', '工作流'],
  },
  {
    slug: 'interview-me',
    name: 'interview-me',
    phase: 'define',
    summary: '每次只问一个问题的深度访谈, 挖掘你真正想要的需求.',
    useWhen: '需求描述不够明确, 或你触发 "interview me" / "grill me" 时.',
    description:
      '通过每次只问一个问题的结构化访谈, 挖掘用户真正想要什么 (而非他们自以为应该要什么), 直到对底层意图的把握达到约 95%.',
    tags: ['需求', '需求挖掘'],
    featured: true,
  },
  {
    slug: 'idea-refine',
    name: 'idea-refine',
    phase: 'define',
    summary: '通过结构化的发散与收敛思考, 打磨模糊的初始想法.',
    useWhen: '你有一个初步想法, 需要深入探索和压力测试时.',
    description:
      '通过结构化的发散与收敛思考, 将原始想法打磨为清晰、可落地的方案. 先对假设进行压力测试并拓展备选方向, 再收敛至最优解.',
    tags: ['构思', '需求挖掘'],
  },
  {
    slug: 'spec-driven-development',
    name: 'spec-driven-development',
    phase: 'define',
    command: '/spec',
    summary: '编写涵盖目标、结构、代码风格、测试与边界的 PRD - 在编码之前完成.',
    useWhen: '启动新项目、新功能或重大变更时.',
    description:
      '先写规格再编码. 当需求尚不清晰、存在歧义或仅停留在模糊想法时, 编写一份涵盖目标、命令、结构、代码风格、测试与边界的 PRD.',
    tags: ['规格', '规划', '需求'],
    featured: true,
  },
  {
    slug: 'planning-and-task-breakdown',
    name: 'planning-and-task-breakdown',
    phase: 'plan',
    command: '/plan',
    summary: '将规格拆解为附带验收标准与执行顺序的小型可验证任务.',
    useWhen: '已有规格文档, 需要拆分为可实施的工作单元时.',
    description:
      '将工作拆解为带验收标准和依赖顺序的有序任务. 适用于任务过大无从下手、需要评估工作量, 或可以并行推进的场景.',
    tags: ['规划', '任务拆解'],
  },
  {
    slug: 'incremental-implementation',
    name: 'incremental-implementation',
    phase: 'build',
    command: '/build',
    summary: '精简纵向切片 - 实现、测试、验证、提交. 让每次变更都易于回滚.',
    useWhen: '任何涉及多个文件的代码改动.',
    description:
      '以精简的纵向切片方式增量交付变更, 配合 feature flags、安全默认值和易于回滚的改动粒度. 适用于准备一次性编写大量代码前.',
    tags: ['实现', '工作流'],
    featured: true,
  },
  {
    slug: 'test-driven-development',
    name: 'test-driven-development',
    phase: 'build',
    command: '/test',
    summary: 'Red-Green-Refactor (红-绿-重构)、测试金字塔、DAMP 优于 DRY、Beyoncé Rule.',
    useWhen: '实现业务逻辑、修复 Bug 或调整既有行为时.',
    description:
      '以测试驱动开发. 涵盖 Red-Green-Refactor、测试金字塔 (80/15/5)、测试粒度、DAMP 优于 DRY、Beyoncé Rule 以及浏览器测试. 测试是证明, 而非事后补救.',
    tags: ['测试', 'TDD', '质量'],
    featured: true,
  },
  {
    slug: 'context-engineering',
    name: 'context-engineering',
    phase: 'build',
    summary: '在恰当的时机为 agent 提供恰当的信息 - 规则文件、上下文打包、MCP.',
    useWhen: '开启新会话、切换任务或输出质量下滑时.',
    description:
      '优化 agent 上下文配置. 配置规则文件、有意识地打包上下文并接入 MCP 集成, 让 agent 恰好获得所需信息 - 不多不少.',
    tags: ['上下文', 'Agents', 'MCP'],
  },
  {
    slug: 'source-driven-development',
    name: 'source-driven-development',
    phase: 'build',
    summary: '每个框架决策都立足官方文档 - 核验、引用并标出未验证部分.',
    useWhen: '你需要为任何框架或库编写有权威依据、可溯源的代码时.',
    description:
      '让每项实现决策都有官方文档作为依据. 对照一手资料核验、标注引用来源, 并明确提示任何未经确认的内容, 避免代码中混入过时写法.',
    tags: ['文档', '正确性'],
  },
  {
    slug: 'doubt-driven-development',
    name: 'doubt-driven-development',
    phase: 'build',
    summary: '在执行过程中, 以全新上下文对每项非平凡决策进行对抗式审查.',
    useWhen: '风险较高、代码陌生, 或当下验证比事后调试更划算时.',
    description:
      '在每项非平凡决策生效前, 以全新上下文对其进行对抗式审查: CLAIM → EXTRACT → DOUBT → RECONCILE → STOP, 并支持按需由用户授权的跨模型升级复核.',
    tags: ['验证', '质量', 'Agents'],
    featured: true,
  },
  {
    slug: 'frontend-ui-engineering',
    name: 'frontend-ui-engineering',
    phase: 'build',
    summary: '组件架构、设计系统、状态管理、响应式布局与 WCAG 2.1 AA 无障碍标准.',
    useWhen: '构建或修改面向用户的界面时.',
    description:
      '构建生产级、无障碍且响应式的用户界面. 涵盖组件架构、设计系统、状态管理、响应式设计与 WCAG 2.1 AA 无障碍规范 - 让产出达到真实生产水准, 而非一眼 AI 生成感.',
    tags: ['前端', 'UI', '无障碍'],
    featured: true,
  },
  {
    slug: 'api-and-interface-design',
    name: 'api-and-interface-design',
    phase: 'build',
    summary: '契约优先设计、Hyrum’s Law (海勒姆定律)、One-Version Rule (单一版本原则) 与错误语义.',
    useWhen: '设计 API、模块边界或公共接口时.',
    description:
      '指导稳定的 API 与接口设计. 涵盖契约优先设计、Hyrum’s Law、One-Version Rule、错误语义以及面向 REST、GraphQL 和模块间类型契约的边界校验.',
    tags: ['API', '架构'],
  },
  {
    slug: 'browser-testing-with-devtools',
    name: 'browser-testing-with-devtools',
    phase: 'verify',
    summary: '通过 Chrome DevTools MCP 获取实时运行时数据 - DOM、控制台、网络与性能剖析.',
    useWhen: '构建或调试任何在浏览器中运行的功能时.',
    description:
      '通过 Chrome DevTools MCP 在真实浏览器中开展测试. 检查 DOM、捕获控制台报错、分析网络请求、进行性能剖析, 并借助真实运行时数据验证视觉输出.',
    tags: ['测试', '浏览器', 'MCP'],
  },
  {
    slug: 'debugging-and-error-recovery',
    name: 'debugging-and-error-recovery',
    phase: 'verify',
    summary: '五步排查法: 复现、定位、缩减、修复、加防线, 严格执行停线原则.',
    useWhen: '测试失败、构建中断或出现非预期行为时.',
    description:
      '指导系统化的根因调试. 复现、定位、缩减、修复、加防线 - 配合停线原则 (stop-the-line) 与安全降级策略, 让你真正解决根因, 而非盲目猜测.',
    tags: ['调试', '质量'],
  },
  {
    slug: 'code-review-and-quality',
    name: 'code-review-and-quality',
    phase: 'review',
    command: '/review',
    summary: '五维审查、约 100 行的变更粒度、严重程度分级与审查节奏规范.',
    useWhen: '合并任何代码变更之前.',
    description:
      '围绕正确性、可读性、架构、安全性与性能开展多维代码审查. 规范变更粒度 (~100 行)、严重程度标签 (Critical/Required/Optional/Nit)、审查速度标准以及拆分策略.',
    tags: ['代码审查', '质量', '安全'],
    featured: true,
  },
  {
    slug: 'code-simplification',
    name: 'code-simplification',
    phase: 'review',
    command: '/code-simplify',
    summary: 'Chesterton’s Fence (切斯特顿栅栏原则) 与 500 行法则 - 在保持行为不变的前提下降低复杂度.',
    useWhen: '代码能正常运行, 但可读性或可维护性明显低于应有水平时.',
    description:
      '以清晰可读为目标简化代码. 运用 Chesterton’s Fence 与 500 行法则 - 当代码积累了不必要的包袱时, 在严格保持原有行为的前提下削减复杂度.',
    tags: ['重构', '质量'],
  },
  {
    slug: 'security-and-hardening',
    name: 'security-and-hardening',
    phase: 'review',
    summary: 'OWASP Top 10 防护、鉴权模式、密钥管理与依赖安全审计.',
    useWhen: '处理用户输入、身份认证、数据存储或外部集成时.',
    description:
      '针对安全漏洞加固代码. 涵盖 OWASP Top 10 防护、鉴权模式、密钥管理、依赖审计, 以及面向任何接收不可信数据功能的三层边界防护体系.',
    tags: ['安全', '安全加固'],
    featured: true,
  },
  {
    slug: 'performance-optimization',
    name: 'performance-optimization',
    phase: 'review',
    command: '/webperf',
    summary: '度量优先 - Core Web Vitals 指标、性能剖析、Bundle 分析与 N+1 查询修复.',
    useWhen: '存在性能指标要求或怀疑发生性能回退时.',
    description:
      '全面优化前端、后端、查询与数据库的性能. 坚持度量优先原则 - 设定 Core Web Vitals 目标、开展性能剖析工作流、进行 Bundle 分析与反模式检测. 可通过 /webperf 运行审计.',
    tags: ['性能', 'Web Vitals'],
    featured: true,
  },
  {
    slug: 'git-workflow-and-versioning',
    name: 'git-workflow-and-versioning',
    phase: 'ship',
    summary: '主干开发 (Trunk-based)、原子提交、~100 行变更粒度、提交即存档点.',
    useWhen: '进行任何代码改动时 (始终适用).',
    description:
      '规范 Git 工作流实践. 涵盖主干开发、原子提交、变更粒度控制 (~100 行) 与 "提交即存档点" 模式 - 以及分支管理、冲突解决、版本发布与语义化版本控制.',
    tags: ['Git', '工作流'],
  },
  {
    slug: 'ci-cd-and-automation',
    name: 'ci-cd-and-automation',
    phase: 'ship',
    summary: '左移 (Shift Left)、越快越安全 (Faster is Safer)、feature flags 与质量门禁流水线.',
    useWhen: '搭建或调整构建与部署流水线时.',
    description:
      '自动化 CI/CD 流水线配置. 贯彻 Shift Left、Faster is Safer、feature flags、质量门禁流水线与失败反馈闭环 - 将门禁自动化, 让速度与安全性彼此增益.',
    tags: ['CI/CD', '自动化'],
  },
  {
    slug: 'deprecation-and-migration',
    name: 'deprecation-and-migration',
    phase: 'ship',
    summary: '将代码视为负债的思维、强制 vs 建议性废弃、僵尸代码清理.',
    useWhen: '下线旧系统、迁移用户或关停旧功能时.',
    description:
      '管理功能废弃与系统迁移. 树立 "代码即负债" 意识, 区分强制性废弃与建议性废弃, 落实迁移模式与僵尸代码清理, 辅助判断旧代码该维护还是下线.',
    tags: ['迁移', '维护'],
  },
  {
    slug: 'documentation-and-adrs',
    name: 'documentation-and-adrs',
    phase: 'ship',
    summary: '架构决策记录 (ADR)、API 文档、内联注释规范 - 重点记录 "为什么".',
    useWhen: '做出架构决策、修改 API 或发布新功能时.',
    description:
      '沉淀技术决策与文档. 涵盖架构决策记录 (ADR)、API 文档与行内文档规范 - 为未来的工程师与 agent 留存理解代码库所需的上下文.',
    tags: ['文档', 'ADR'],
  },
  {
    slug: 'observability-and-instrumentation',
    name: 'observability-and-instrumentation',
    phase: 'ship',
    summary: '结构化日志、RED 指标、OpenTelemetry 链路追踪与基于症状的告警.',
    useWhen: '添加遥测埋点, 或上线任何将在生产环境运行的服务时.',
    description:
      '为代码植入可观测性能力, 让生产运行状态清晰可见、易于诊断. 涵盖结构化日志、RED 指标、OpenTelemetry 追踪与基于症状的告警 - 边构建边埋点, 而非出事后再补救.',
    tags: ['可观测性', '生产环境'],
  },
  {
    slug: 'shipping-and-launch',
    name: 'shipping-and-launch',
    phase: 'ship',
    command: '/ship',
    summary: '上线前检查清单、feature-flag 生命周期、灰度发布与回滚预案.',
    useWhen: '准备向生产环境部署上线时.',
    description:
      '为生产发布保驾护航. 涵盖上线前检查清单、feature-flag 生命周期、灰度发布、回滚流程与监控配置. 通过 /ship 并行分发给多位审查角色, 最终汇总为发布放行/阻断 (go/no-go) 结论.',
    tags: ['上线', '生产环境', '灰度发布'],
    featured: true,
  },
];

export const skillsByPhase = phases.map((phase) => ({
  phase,
  skills: skills.filter((s) => s.phase === phase.id),
}));

export const featuredSkills = skills.filter((s) => s.featured);

export function getSkill(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug);
}

export const totalSkills = skills.length;

export const REPO_URL = 'https://github.com/addyosmani/agent-skills';
export const INSTALL_CMD = 'npx skills add addyosmani/agent-skills';
