// Specialist review personas - from agent-skills/agents/
export interface Persona {
  slug: string;
  name: string;
  role: string;
  perspective: string;
  command?: string;
}

export const personas: Persona[] = [
  {
    slug: 'code-reviewer',
    name: 'code-reviewer',
    role: '资深主任工程师 (Senior Staff Engineer)',
    perspective:
      '以 "主任工程师是否会批准这段代码?" 为标准的五维代码审查.',
  },
  {
    slug: 'test-engineer',
    name: 'test-engineer',
    role: 'QA 质量保障专家',
    perspective: '测试策略、覆盖率分析与 "用证据证明 (Prove-It)" 模式.',
  },
  {
    slug: 'security-auditor',
    name: 'security-auditor',
    role: '安全工程师',
    perspective: '漏洞检测、威胁建模与 OWASP 安全评估.',
  },
  {
    slug: 'web-performance-auditor',
    name: 'web-performance-auditor',
    role: 'Web 性能工程师',
    perspective:
      '提供快速/深度两种模式的 Core Web Vitals 审计, 并严格遵守指标诚实原则. 通过 /webperf 运行.',
    command: '/webperf',
  },
];

// Slash commands mapped to the lifecycle.
export interface Command {
  cmd: string;
  doing: string;
  principle: string;
}

export const commands: Command[] = [
  { cmd: '/spec', doing: '定义要构建什么', principle: '先写规格再编码' },
  { cmd: '/plan', doing: '规划如何实现', principle: '小而原子的任务' },
  { cmd: '/build', doing: '增量式构建', principle: '一次只做一个切片' },
  { cmd: '/test', doing: '证明功能可用', principle: '测试即证明' },
  { cmd: '/review', doing: '合并前代码审查', principle: '持续改善代码健康度' },
  { cmd: '/webperf', doing: '审计 Web 性能', principle: '先度量再优化' },
  { cmd: '/code-simplify', doing: '简化既有代码', principle: '清晰胜于炫技' },
  { cmd: '/ship', doing: '发布到生产环境', principle: '越快越安全' },
];

// Reference checklists - from agent-skills/references/
export const references = [
  { name: 'definition-of-done', covers: '每次变更都必须跨过的常设完成标准.' },
  { name: 'testing-patterns', covers: '测试结构、命名规范、Mock 技巧以及 React/API/E2E 示例.' },
  { name: 'security-checklist', covers: '提交前检查、鉴权机制、安全响应头与 OWASP Top 10.' },
  { name: 'performance-checklist', covers: 'Core Web Vitals 目标阈值与实测命令.' },
  { name: 'accessibility-checklist', covers: '键盘导航、屏幕阅读器、ARIA 属性与检测工具.' },
  { name: 'observability-checklist', covers: '结构化日志、RED/USE 指标、链路追踪与告警.' },
  { name: 'orchestration-patterns', covers: '多角色编排的常用模式与反模式.' },
];
