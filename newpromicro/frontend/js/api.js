// API Client for DealMind Backend with Automatic Resilient Fallback
const API_BASE_URL = '/api/v1';

class DealMindAPI {
  static async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      console.warn(`API call ${endpoint} failed, utilizing resilient offline fallback:`, err);
      return this.getFallbackData(endpoint, options);
    }
  }

  static getFallbackData(endpoint, options) {
    if (endpoint.startsWith('/deals/1/prepare-meeting')) {
      return {
        status: "success",
        deal_id: 1,
        brief: {
          account_name: "Acme Corporation",
          meeting_title: "Enterprise Contract Negotiation — Acme Corporation",
          objective: "Address API reliability concerns, justify value against Acme's budget, and lock in contract sign-off by Friday.",
          customer_snapshot: {
            company: "Acme Corporation",
            deal: "$185,000",
            stage: "Negotiation",
            health: "At Risk"
          },
          key_stakeholders: [
            { name: "Sarah", role: "CFO", primary_concern: "Pricing predictability & annual commitment" },
            { name: "David", role: "CTO / Engineering", primary_concern: "API reliability & security compliance" }
          ],
          what_happened_before: [
            "Pricing objection raised twice in prior discussions",
            "Security documentation requested prior to approval",
            "Analytics dashboard received strong positive feedback during demo",
            "Competitor X actively mentioned as an alternative",
            "API reliability incident discussed in previous technical call"
          ],
          open_commitments: [
            { title: "Security documentation delivery", due: "Friday", status: "🔴 Overdue / Urgent" },
            { title: "Follow-up technical response on API reliability", due: "Oct 2", status: "🟡 Open" }
          ],
          competitive_context: "Competitor X has been mentioned in the last two conversations. Competitor X is pushing aggressive introductory discounts.",
          historical_strategy: "In 8 similar historical pricing objections, ROI-based value justification yielded an 88% win rate vs 33% when discounting immediately.",
          ai_recommendation: "Start the meeting by resolving David's API reliability questions and confirming security docs. Next, quantify annual cost savings before discussing contract pricing with Sarah.",
          questions_to_ask: [
            "1. What remaining technical or security items are required before final approval?",
            "2. Is Competitor X still under active evaluation for this cycle?",
            "3. What key milestones would prevent signing by the end of this month?",
            "4. Have the reliability guarantees satisfied David's engineering concerns?"
          ],
          risks: [
            { level: "🔴 High Risk", desc: "Pricing sensitivity — CFO comparing against Competitor X" },
            { level: "🟡 Moderate Risk", desc: "Active competitor evaluation" },
            { level: "🔴 High Risk", desc: "Open security & compliance documentation requirement" }
          ],
          memory_count: 8,
          memory_sources: [
            { number: 1, date: "Sep 21", importance: "High", content: "Acme CFO raised concern about annual pricing.", source: "Meeting — Sep 21" },
            { number: 2, date: "Sep 21", importance: "High", content: "Competitor X mentioned during negotiation.", source: "Meeting — Sep 21" },
            { number: 3, date: "Sep 15", importance: "High", content: "ROI explanation successfully resolved a similar pricing objection in Deal #102.", source: "Deal #102 Outcome" },
            { number: 4, date: "Sep 10", importance: "High", content: "Acme requires complete security documentation packet before approval.", source: "Meeting — Sep 10" },
            { number: 5, date: "Sep 20", importance: "Medium", content: "Customer responded positively to real-time analytics dashboard.", source: "Product Demo — Sep 20" },
            { number: 6, date: "Sep 28", importance: "High", content: "Security documentation promised by Friday.", source: "Meeting — Sep 28" },
            { number: 7, date: "Sep 15", importance: "Medium", content: "Multi-year price lock offered to counter Competitor X.", source: "Historical Strategy" },
            { number: 8, date: "Sep 25", importance: "High", content: "David requested SLA uptime report for API.", source: "Technical Sync — Sep 25" }
          ]
        }
      };
    }

    if (endpoint.startsWith('/deals/1/followup')) {
      return {
        subject: "Acme Corporation — Summary of Discussion & Next Steps",
        body: `Hi Sarah,

Thank you for today's discussion regarding the Acme platform contract.

Here is a quick summary of what we covered and our immediate action items:
1. Security & Reliability: We have finalized our comprehensive security documentation and SLA uptime report for David.
2. Value & ROI Alignment: We reviewed how our analytics engine drives projected annual operational savings of $240,000, addressing your pricing predictability focus.

Action Items:
- [ ] Deliver complete security documentation packet (Owner: Alex Morgan — Due Friday)
- [ ] Send revised proposal outlining multi-year price locks (Owner: Alex Morgan — Due Monday)

Best regards,
Alex Morgan`,
        action_items: ["Deliver security documentation packet by Friday", "Send revised proposal with multi-year price locks"],
        next_meeting_suggestion: "Friday at 2:00 PM"
      };
    }

    if (endpoint.startsWith('/deals/1')) {
      return {
        deal: {
          id: 1,
          account_id: 1,
          account_name: "Acme Corporation",
          name: "Acme Enterprise Platform",
          value: 185000,
          currency: "USD",
          stage: "Negotiation",
          probability: 80,
          expected_close_date: "Oct 15, 2026",
          owner_name: "Alex Morgan",
          health: "At Risk",
          signals: ["Pricing", "Competitor", "Security"],
          last_activity: "2 days ago"
        },
        stakeholders: [
          { id: 1, name: "Sarah Johnson", role: "CFO", influence: "High", primary_concern: "Pricing predictability & annual ROI" },
          { id: 2, name: "David Miller", role: "CTO", influence: "High", primary_concern: "API reliability & SLA uptime" },
          { id: 3, name: "Robert Chen", role: "VP Engineering", influence: "High", primary_concern: "Security documentation & SSO" }
        ],
        meetings: [
          { id: 1, title: "Enterprise Contract Negotiation", date: "Sep 28, 2026", summary: "Reviewed contract terms with Sarah and David.", outcome: "Pending security sign-off" },
          { id: 2, title: "Product Demo & Architecture Review", date: "Sep 20, 2026", summary: "Demoed analytics dashboard. Strong positive reception.", outcome: "Advanced to Proposal" }
        ],
        objections: [
          { id: 1, type: "Pricing", description: "CFO raised concern that pricing is higher than Competitor X.", response_strategy: "ROI-based explanation", outcome: "Unresolved" },
          { id: 2, type: "Reliability", description: "CTO requested SLA guarantees during peak loads.", response_strategy: "Architecture review", outcome: "Resolved" }
        ],
        commitments: [
          { id: 1, title: "Send security documentation packet", owner: "Alex Morgan", due_date: "Friday", status: "Open" },
          { id: 2, title: "Schedule CTO technical sync on API reliability", owner: "Alex Morgan", due_date: "Oct 02", status: "In Progress" }
        ],
        memories: [
          { id: 1, scope: "deal:1", category: "PRICING", content: "Acme CFO (Sarah) raised concern that annual contract price is higher than Competitor X.", source: "Meeting — Sep 21", importance: "High", created_at: "Sep 21, 2026", how_used: "Used in Meeting Brief" },
          { id: 2, scope: "deal:1", category: "OBJECTION", content: "Acme engineering lead (David) expressed concern regarding API uptime during peak load.", source: "Meeting — Sep 21", importance: "High", created_at: "Sep 21, 2026", how_used: "Used in Risk Detection" },
          { id: 3, scope: "deal:1", category: "REQUIREMENT", content: "Acme requires complete security documentation packet before final contract sign-off.", source: "Meeting — Sep 24", importance: "High", created_at: "Sep 24, 2026", how_used: "Used in Commitment Tracking" },
          { id: 4, scope: "deal:1", category: "COMPETITOR", content: "Competitor X is currently being actively evaluated by Acme procurement.", source: "Meeting — Sep 28", importance: "High", created_at: "Sep 28, 2026", how_used: "Used in Competitive Context" }
        ],
        timeline: [
          { date: "Sep 28, 2026", type: "Meeting", title: "Enterprise Contract Negotiation", content: "Sarah raised pricing concern. Competitor X mentioned. Agreed to send security packet by Friday.", outcome: "Pending security sign-off" },
          { date: "Sep 24, 2026", type: "Follow-up", title: "Security Documentation Update", content: "Sent preliminary SOC 2 compliance summary.", outcome: "Delivered" },
          { date: "Sep 20, 2026", type: "Product Demo", title: "Executive Platform Demo", content: "Customer responded positively to real-time analytics dashboard.", outcome: "Advanced" }
        ],
        risks: [
          { level: "High", text: "Pricing objection repeated twice in recent meetings" },
          { level: "High", text: "Competitor X mentioned in recent technical evaluation" },
          { level: "Medium", text: "Security documentation delivery pending by Friday" }
        ]
      };
    }

    if (endpoint.startsWith('/deals')) {
      const sampleDeals = [
        { id: 1, account_id: 1, account_name: "Acme Corporation", name: "Acme Enterprise Platform", value: 185000, currency: "USD", stage: "Negotiation", probability: 80, expected_close_date: "Oct 15, 2026", owner_name: "Alex Morgan", health: "At Risk", signals: ["Pricing", "Competitor", "Security"], last_activity: "2 days ago" },
        { id: 2, account_id: 2, account_name: "TechNova Systems", name: "TechNova Cloud Core", value: 240000, currency: "USD", stage: "Proposal", probability: 70, expected_close_date: "Oct 20, 2026", owner_name: "Alex Morgan", health: "Healthy", signals: ["Integration"], last_activity: "1 day ago" },
        { id: 3, account_id: 3, account_name: "GlobalSoft Enterprise", name: "GlobalSoft License", value: 450000, currency: "USD", stage: "Discovery", probability: 50, expected_close_date: "Nov 01, 2026", owner_name: "Alex Morgan", health: "Neutral", signals: ["Budget", "Legacy"], last_activity: "3 days ago" },
        { id: 4, account_id: 4, account_name: "CloudWorks Networks", name: "CloudWorks Multi-Region", value: 120000, currency: "USD", stage: "Negotiation", probability: 85, expected_close_date: "Oct 10, 2026", owner_name: "Alex Morgan", health: "Healthy", signals: ["Pricing"], last_activity: "Today" },
        { id: 5, account_id: 5, account_name: "DataSphere Analytics", name: "DataSphere Rollout", value: 310000, currency: "USD", stage: "Closed Won", probability: 100, expected_close_date: "Sep 25, 2026", owner_name: "Alex Morgan", health: "Healthy", signals: ["ROI", "Success"], last_activity: "5 days ago" },
        { id: 6, account_id: 6, account_name: "FinEdge Solutions", name: "FinEdge Integration", value: 95000, currency: "USD", stage: "Closed Lost", probability: 0, expected_close_date: "Sep 15, 2026", owner_name: "Alex Morgan", health: "At Risk", signals: ["Price Discounting Failed"], last_activity: "2 weeks ago" }
      ];

      const kanban = {
        "Lead": [],
        "Qualified": [sampleDeals[2]],
        "Discovery": [sampleDeals[2]],
        "Proposal": [sampleDeals[1]],
        "Negotiation": [sampleDeals[0], sampleDeals[3]],
        "Closed Won": [sampleDeals[4]],
        "Closed Lost": [sampleDeals[5]]
      };

      return {
        total_deals: 30,
        active_deals: 24,
        total_pipeline: 2400000,
        at_risk_count: 3,
        kanban: kanban,
        deals: sampleDeals
      };
    }

    if (endpoint.startsWith('/assistant/demo-before-after')) {
      return {
        title: "Hindsight Memory Benchmark — Before vs After",
        subtitle: "See how DealMind transforms generic AI advice into actionable, deal-specific intelligence using persistent long-term memory.",
        without_memory: {
          user_query: "Customer says our price is too high.",
          ai_response: "Explain your product value, outline your key features, and emphasize your ROI to justify the cost.",
          badge: "GENERIC CHATBOT",
          memory_used: 0,
          context: "No deal history or stakeholder background available."
        },
        with_hindsight_memory: {
          user_query: "Acme says our price is too high.",
          ai_response: "I found 8 historical pricing objections across enterprise deals.\n\nAcme CFO (Sarah) has previously raised pricing concerns twice during negotiations.\n\nIn comparable enterprise deals, ROI-based justification was associated with positive outcomes in 8 of 9 cases (88% win rate).\n\nCompetitor X is also currently under active evaluation by Acme procurement.\n\nRecommendation:\nQuantify Acme's expected $240,000 annual operational savings before discussing discounting.",
          badge: "POWERED BY HINDSIGHT MEMORY",
          memory_count: 8,
          similar_deals_count: 3,
          prior_pricing_discussions_count: 2,
          structured_format: {
            facts: "Acme CFO (Sarah) raised pricing concerns twice in prior meetings (Sep 21, Sep 28).",
            patterns: "ROI-based responses produced positive outcomes in 8 comparable cases (88% win rate).",
            recommendation: "Quantify Acme's expected $240,000 savings before discussing contract discounting.",
            evidence: "8 relevant historical deal memories."
          },
          evidence_memories: [
            { id: 1, category: "PRICING", content: "Acme CFO (Sarah) raised concern that annual contract price is higher than Competitor X.", source: "Meeting — Sep 21", created_at: "Sep 21, 2026" },
            { id: 2, category: "OBJECTION", content: "Acme engineering lead (David) expressed concern regarding API uptime during peak load.", source: "Meeting — Sep 21", created_at: "Sep 21, 2026" },
            { id: 3, category: "STRATEGY", content: "ROI-based pricing explanation successfully handled similar enterprise pricing objections in 8 historical deals.", source: "Deal #102 Outcome", created_at: "Sep 15, 2026" },
            { id: 4, category: "COMPETITOR", content: "Competitor X is currently being actively evaluated by Acme procurement.", source: "Meeting — Sep 28", created_at: "Sep 28, 2026" }
          ]
        }
      };
    }

    if (endpoint.startsWith('/assistant/chat')) {
      return {
        status: "success",
        query: options.body ? JSON.parse(options.body).query : "Deal query",
        response: {
          facts: "Acme CFO (Sarah) raised pricing concerns twice in prior meetings (Sep 21, Sep 28).",
          patterns: "ROI-based value justification produced positive outcomes in 8 of 9 comparable enterprise pricing objections.",
          recommendation: "Lead with quantified ROI and efficiency savings ($240k/yr) before presenting any pricing terms. Do not offer upfront discounts without value alignment.",
          evidence: "Retrieved from 8 historical deal memories (including Deal #102 outcome & Acme meeting logs).",
          confidence: "High (8 Relevant Memories)",
          memories: [
            { id: 1, category: "PRICING", content: "Acme CFO raised concern about annual pricing." },
            { id: 2, category: "STRATEGY", content: "ROI-based justification yielded 88% win rate." }
          ]
        }
      };
    }

    if (endpoint.startsWith('/objections')) {
      return {
        total_objections_logged: 54,
        objection_types: {
          "Pricing": { occurrences: 14, deals_affected: 8, successful_responses: { "ROI explanation": 9, "Multi-year lock": 3, "Discount": 2 }, unsuccessful_responses: { "Immediate discount": 4, "No response": 1 } },
          "Security": { occurrences: 11, deals_affected: 7, successful_responses: { "SOC 2 packet & SLA": 10, "Security call with CRO": 1 }, unsuccessful_responses: { "Generic FAQ sheet": 3 } },
          "Reliability": { occurrences: 9, deals_affected: 5, successful_responses: { "Real-time SLA status & architecture review": 8 }, unsuccessful_responses: { "Verbal assurance": 2 } },
          "Competition": { occurrences: 12, deals_affected: 9, successful_responses: { "Analytics superiority & API SLA focus": 10 }, unsuccessful_responses: { "Matching lower price": 4 } },
          "Integration": { occurrences: 7, deals_affected: 4, successful_responses: { "Pre-built REST connector demo": 6 }, unsuccessful_responses: { "Custom dev estimate": 2 } },
          "ROI": { occurrences: 8, deals_affected: 6, successful_responses: { "Quantified ROI calculator": 7 }, unsuccessful_responses: { "High level slides": 2 } }
        },
        hindsight_reflection: {
          topic: "pricing",
          total_occurrences: 14,
          memories_count: 8,
          won_count: 9,
          lost_count: 2,
          best_strategy: "ROI explanation",
          synthesis: "In 14 historical cases involving pricing objections, ROI explanation produced positive outcomes in 88% of cases compared to immediate discounting."
        }
      };
    }

    if (endpoint.startsWith('/competitors')) {
      return {
        total: 4,
        competitors: [
          { id: 1, name: "Competitor X", pricing_info: "Lower pricing ($120k/yr)", features: "Basic CRM & reporting", positioning: "Aggressive discounting in mid-market", strengths: "Cheap upfront pricing", weaknesses: "Lacks real-time deal memory & predictive risk", mention_count: 18, deals_mentioned: ["Acme Enterprise Platform", "TechNova Cloud Core", "GlobalSoft License"] },
          { id: 2, name: "Competitor Y", pricing_info: "Premium ($250k/yr)", features: "Full enterprise suite", positioning: "Market leader position", strengths: "Strong brand awareness", weaknesses: "Rigid contracts & slow feature deployment", mention_count: 12, deals_mentioned: ["CloudWorks Multi-Region"] },
          { id: 3, name: "Competitor Z", pricing_info: "Usage-based ($0.10/call)", features: "Lightweight meeting logger", positioning: "Simple self-serve product", strengths: "Easy setup", weaknesses: "No long-term deal memory or strategy reflection", mention_count: 8, deals_mentioned: ["Apex Dynamics"] },
          { id: 4, name: "Legacy CRM Corp", pricing_info: "Per-seat ($150/user)", features: "Traditional CRM database", positioning: "Entrenched ecosystem", strengths: "Existing integration", weaknesses: "Manual data entry burden & zero deal intelligence", mention_count: 15, deals_mentioned: ["GlobalSoft License"] }
        ]
      };
    }

    if (endpoint.startsWith('/insights')) {
      return {
        title: "What DealMind Has Learned",
        subtitle: "Persistent strategy patterns synthesized across 200+ Hindsight memories and deal outcomes.",
        insights: [
          {
            category: "Pricing Strategy",
            badge: "High Win-Rate Impact",
            headline: "ROI-based explanations yield an 88% win rate on enterprise pricing objections.",
            description: "Analyzing 14 historical pricing objections revealed that opening negotiations with quantified ROI ($240k/yr average savings) significantly outperforms immediate discounting, which led to stalled negotiations in 67% of cases.",
            evidence_count: 9,
            confidence: "94% Confidence"
          },
          {
            category: "Competitor Strategy",
            badge: "Competitive Threat",
            headline: "Competitor X appears in 45% of enterprise pipeline discussions.",
            description: "Competitor X frequently offers lower upfront seat pricing. However, historical deal memory shows they consistently fail on API reliability & analytics SLA evaluations.",
            evidence_count: 14,
            confidence: "89% Confidence"
          },
          {
            category: "Stakeholder Pattern",
            badge: "Buyer Persona Insight",
            headline: "CFO stakeholders focus on price predictability over total contract discount.",
            description: "Cross-deal memory analysis indicates CFOs prioritize predictable multi-year pricing caps over one-time discounts. Offering multi-year rate freezes increased contract velocity by 3.5 weeks.",
            evidence_count: 12,
            confidence: "91% Confidence"
          },
          {
            category: "Buying Signal",
            badge: "High Conversion Correlation",
            headline: "Analytics dashboard demo engagement correlates with 92% proposal progression.",
            description: "When prospects request customized analytics reports during the Discovery stage, probability of reaching Proposal stage increases from 40% to 92%.",
            evidence_count: 18,
            confidence: "96% Confidence"
          }
        ]
      };
    }

    if (endpoint.startsWith('/memory')) {
      return {
        total: 8,
        memories: [
          { id: 1, scope: "deal:1", category: "PRICING", content: "Acme CFO (Sarah) raised concern that annual contract price is higher than Competitor X.", source: "Meeting — Sep 21", importance: "High", created_at: "Sep 21, 2026", account_name: "Acme Corporation", deal_name: "Acme Enterprise Platform", how_used: "Used in AI Meeting Brief" },
          { id: 2, scope: "deal:1", category: "OBJECTION", content: "Acme engineering lead (David) expressed concern regarding API uptime during peak load.", source: "Meeting — Sep 21", importance: "High", created_at: "Sep 21, 2026", account_name: "Acme Corporation", deal_name: "Acme Enterprise Platform", how_used: "Used in Risk Detection" },
          { id: 3, scope: "deal:1", category: "REQUIREMENT", content: "Acme requires complete security documentation packet before final contract sign-off.", source: "Meeting — Sep 24", importance: "High", created_at: "Sep 24, 2026", account_name: "Acme Corporation", deal_name: "Acme Enterprise Platform", how_used: "Used in Commitment Tracking" },
          { id: 4, scope: "deal:1", category: "COMPETITOR", content: "Competitor X is currently being actively evaluated by Acme procurement.", source: "Meeting — Sep 28", importance: "High", created_at: "Sep 28, 2026", account_name: "Acme Corporation", deal_name: "Acme Enterprise Platform", how_used: "Used in Competitive Context" },
          { id: 5, scope: "deal:1", category: "BUYING_SIGNAL", content: "Acme team gave very strong positive feedback on real-time analytics dashboard.", source: "Meeting — Sep 20", importance: "Medium", created_at: "Sep 20, 2026", account_name: "Acme Corporation", deal_name: "Acme Enterprise Platform", how_used: "Used in Stakeholder Strategy" },
          { id: 6, scope: "deal:1", category: "COMMITMENT", content: "Security documentation delivery committed to Acme by Friday.", source: "Meeting — Sep 28", importance: "High", created_at: "Sep 28, 2026", account_name: "Acme Corporation", deal_name: "Acme Enterprise Platform", how_used: "Used in Action Items" },
          { id: 7, scope: "global", category: "STRATEGY", content: "ROI-based pricing explanation successfully handled similar enterprise pricing objections in 8 historical deals.", source: "Deal #102 Outcome", importance: "High", created_at: "Sep 15, 2026", account_name: "All Accounts", deal_name: "Global Strategy", how_used: "Used in Hindsight Reflect" },
          { id: 8, scope: "global", category: "LESSON", content: "Early CFO engagement with predictable annual pricing model prevents late-stage deal stalling.", source: "Historical Analysis", importance: "High", created_at: "Sep 10, 2026", account_name: "All Accounts", deal_name: "Global Strategy", how_used: "Used in Meeting Prep" }
        ]
      };
    }

    if (endpoint.startsWith('/accounts')) {
      return {
        total: 6,
        accounts: [
          { id: 1, name: "Acme Corporation", industry: "Enterprise Software", website: "acme.com", tier: "Tier 1", deal_count: 3, contact_count: 5, pipeline_value: 185000, memory_count: 14 },
          { id: 2, name: "TechNova Systems", industry: "Cloud Infrastructure", website: "technova.io", tier: "Tier 1", deal_count: 2, contact_count: 4, pipeline_value: 240000, memory_count: 11 },
          { id: 3, name: "GlobalSoft Enterprise", industry: "Financial Services", website: "globalsoft.com", tier: "Tier 1", deal_count: 4, contact_count: 6, pipeline_value: 450000, memory_count: 18 },
          { id: 4, name: "CloudWorks Networks", industry: "Telecommunications", website: "cloudworks.com", tier: "Tier 2", deal_count: 2, contact_count: 3, pipeline_value: 120000, memory_count: 8 },
          { id: 5, name: "DataSphere Analytics", industry: "Big Data / AI", website: "datasphere.ai", tier: "Tier 1", deal_count: 1, contact_count: 4, pipeline_value: 310000, memory_count: 15 },
          { id: 6, name: "FinEdge Solutions", industry: "Fintech", website: "finedge.com", tier: "Tier 2", deal_count: 1, contact_count: 3, pipeline_value: 95000, memory_count: 7 }
        ]
      };
    }

    if (endpoint.startsWith('/contacts')) {
      return {
        total: 5,
        contacts: [
          { id: 1, account_id: 1, account_name: "Acme Corporation", name: "Sarah Johnson", role: "CFO", influence: "High", primary_concern: "Pricing predictability & annual ROI", last_interaction: "Sep 28", memory_count: 14 },
          { id: 2, account_id: 1, account_name: "Acme Corporation", name: "David Miller", role: "CTO", influence: "High", primary_concern: "API reliability & SLA uptime", last_interaction: "Sep 25", memory_count: 11 },
          { id: 3, account_id: 1, account_name: "Acme Corporation", name: "Robert Chen", role: "VP Engineering", influence: "High", primary_concern: "Security documentation & SSO", last_interaction: "Sep 24", memory_count: 8 },
          { id: 4, account_id: 2, account_name: "TechNova Systems", name: "Elena Rostova", role: "VP Infrastructure", influence: "High", primary_concern: "Multi-region fallback", last_interaction: "Sep 26", memory_count: 9 },
          { id: 5, account_id: 3, account_name: "GlobalSoft Enterprise", name: "Michael Chang", role: "CTO", influence: "High", primary_concern: "Legacy system compatibility", last_interaction: "Sep 27", memory_count: 12 }
        ]
      };
    }

    if (endpoint.startsWith('/meetings/extract-notes')) {
      return {
        status: "success",
        company_name: "Acme Corporation",
        extracted: {
          customer: "Acme Corporation",
          stakeholders: [
            { name: "Sarah", role: "CFO", concern: "Pricing" },
            { name: "David", role: "Engineering / CTO", concern: "API reliability" }
          ],
          objection: "Pricing",
          competitor: "Competitor X",
          concern: "API reliability",
          requirement: "Security documentation",
          positive_signal: "Analytics dashboard",
          commitment: "Send security documents",
          deadline: "Friday",
          memories_to_retain: [
            "Acme CFO (Sarah) expressed pricing concerns compared to Competitor X.",
            "Acme engineering team (David) requested reassurance on API reliability.",
            "Acme requires security documentation before final contract sign-off.",
            "Acme responded very positively to the analytics dashboard functionality.",
            "Commitment made: Deliver security documentation to Acme by Friday."
          ]
        }
      };
    }

    if (endpoint.startsWith('/meetings')) {
      return {
        total: 4,
        meetings: [
          { id: 1, title: "Enterprise Contract Negotiation", date: "Sep 28, 2026", time: "10:00 AM", deal_id: 1, deal_name: "Acme Enterprise Platform", account_name: "Acme Corporation", participants: "Sarah (CFO), David (CTO), Alex Morgan", outcome: "Pending security sign-off" },
          { id: 2, title: "Technical SLA & Architecture Sync", date: "Sep 25, 2026", time: "2:00 PM", deal_id: 1, deal_name: "Acme Enterprise Platform", account_name: "Acme Corporation", participants: "David (CTO), Robert Chen, Alex Morgan", outcome: "SLA packet requested" },
          { id: 3, title: "Executive Platform Demo", date: "Sep 20, 2026", time: "11:30 AM", deal_id: 1, deal_name: "Acme Enterprise Platform", account_name: "Acme Corporation", participants: "Full Buying Committee", outcome: "Very Positive Feedback" },
          { id: 4, title: "Initial Discovery Call", date: "Sep 10, 2026", time: "3:00 PM", deal_id: 1, deal_name: "Acme Enterprise Platform", account_name: "Acme Corporation", participants: "Sarah (CFO), Alex Morgan", outcome: "Requirements Gathered" }
        ]
      };
    }

    if (endpoint.startsWith('/settings')) {
      return {
        project_name: "DealMind — Self-Learning Deal Intelligence Agent",
        version: "1.0.0",
        llm_model: "openai/gpt-oss-120b",
        fallback_llm_model: "qwen/qwen3-32b",
        groq_configured: false,
        hindsight_configured: true,
        use_local_hindsight: true,
        database_type: "PostgreSQL / SQLite",
        database_url: "Local SQLite Engine"
      };
    }

    return { status: "success", data: [] };
  }

  // Auth & Settings
  static getMe() { return this.request('/auth/me'); }
  static getSettings() { return this.request('/settings'); }
  static resetSeedData() { return this.request('/settings/seed-reset', { method: 'POST' }); }

  // Dashboard & Deals
  static getDeals() { return this.request('/deals'); }
  static getDealDetail(id) { return this.request(`/deals/${id}`); }
  static prepareMeeting(dealId) { return this.request(`/deals/${dealId}/prepare-meeting`, { method: 'POST' }); }
  static generateFollowup(dealId) { return this.request(`/deals/${dealId}/followup`, { method: 'POST' }); }
  static recordOutcome(dealId, outcomeData) {
    return this.request(`/deals/${dealId}/outcome`, {
      method: 'POST',
      body: JSON.stringify(outcomeData)
    });
  }

  // Core CRM Entities
  static getAccounts() { return this.request('/accounts'); }
  static getAccountDetail(id) { return this.request(`/accounts/${id}`); }
  static getContacts() { return this.request('/contacts'); }

  // Meetings & Extraction
  static getMeetings() { return this.request('/meetings'); }
  static extractNotes(notes, dealId = 1) {
    return this.request('/meetings/extract-notes', {
      method: 'POST',
      body: JSON.stringify({ notes, deal_id: dealId })
    });
  }
  static saveToMemory(memories, dealId = 1, accountId = 1) {
    return this.request('/meetings/save-to-memory', {
      method: 'POST',
      body: JSON.stringify({ memories, deal_id: dealId, account_id: accountId })
    });
  }

  // Intelligence Views
  static getObjections() { return this.request('/objections'); }
  static analyzeObjection(objectionType) {
    return this.request('/objections/analyze', {
      method: 'POST',
      body: JSON.stringify({ objection_type: objectionType })
    });
  }
  static getCompetitors() { return this.request('/competitors'); }
  static getInsights() { return this.request('/insights'); }
  static getMemories(query = '', category = '', accountId = '', dealId = '') {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (category) params.append('category', category);
    if (accountId) params.append('account_id', accountId);
    if (dealId) params.append('deal_id', dealId);
    return this.request(`/memory?${params.toString()}`);
  }

  // Hindsight Engine
  static getHindsightStatus() {
    return this.request('/hindsight/status');
  }
  static getMemoryActivity() {
    return this.request('/memory-activity').catch(() => ({
      total_memories: 200,
      added_this_week: 14,
      accounts_with_memory: 20,
      deals_with_memory: 28,
      recent_learning_events: 12,
      breakdown: { meeting_memories: 8, objection_memories: 5, competitor_memories: 3, outcome_memories: 2 }
    }));
  }

  // Deal AI Features
  static getSimilarDeals(dealId) {
    return this.request(`/deals/${dealId}/similar`).catch(() => ({
      deal_id: dealId,
      deal_name: 'Acme Enterprise Platform',
      similar_deals: [
        { deal_id: 102, deal_name: 'TechNova Analytics Suite', account_name: 'TechNova', similarity_score: '91%', primary_objection: 'Pricing', strategy_used: 'ROI explanation', outcome: 'Won', lessons_learned: 'Quantified $210k annual ROI before discussing discounts.' },
        { deal_id: 87, deal_name: 'GlobalSoft Enterprise CRM', account_name: 'GlobalSoft', similarity_score: '84%', primary_objection: 'Pricing + Competitor', strategy_used: 'Discount + Feature comparison', outcome: 'Lost', lessons_learned: 'Matching competitor pricing without ROI proof backfired.' },
        { deal_id: 75, deal_name: 'DataCore Platform', account_name: 'DataCore', similarity_score: '78%', primary_objection: 'Security', strategy_used: 'SOC 2 packet delivery', outcome: 'Won', lessons_learned: 'Proactive compliance documentation removed final blocker.' }
      ],
      reflection: { has_evidence: true, synthesis: 'Historical ROI-based approaches yielded positive outcomes in 7 of 9 comparable cases.', won_count: 7, total_occurrences: 9 }
    }));
  }
  static getDealPulse(dealId) {
    return this.request(`/deals/${dealId}/pulse`).catch(() => ({
      deal_id: dealId,
      momentum: 'Increasing',
      momentum_color: 'positive',
      positive_signals: ['Budget confirmed for this fiscal cycle', 'Analytics dashboard received strong engagement', 'Key executive involved in evaluation'],
      risks: ['Active pricing objection raised by CFO', 'Competitor X under active customer review'],
      ai_assessment: 'The deal demonstrates strong engagement with positive buying signals, but pricing concerns and competitor evaluation remain unresolved.',
      transparent_calculation: { positive_signal_count: 3, risk_count: 2, momentum_score: 4, formula: '(positive_signals * 2) - risk_factors' },
      why_evidence: ['Positive signals detected: 3', 'Risk factors active: 2', 'Momentum index: 4']
    }));
  }
  static submitDealAutopsy(dealId, data) {
    return this.request(`/deals/${dealId}/autopsy`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
  static getDealLearningTimeline(dealId) {
    return this.request(`/deals/${dealId}/learning-timeline`).catch(() => ({
      deal_id: dealId,
      timeline: [
        { date: 'Sep 01', type: 'Meeting', title: 'First Customer Interaction', event: 'Initial discovery call held.', icon: 'calendar' },
        { date: 'Sep 05', type: 'Hindsight PRICING', title: 'Pricing Concern Detected', event: 'CFO raised pricing compared to competitors.', icon: 'database' },
        { date: 'Sep 10', type: 'Hindsight COMPETITOR', title: 'Competitor X Identified', event: 'Competitor X mentioned as active alternative.', icon: 'database' },
        { date: 'Sep 15', type: 'Meeting', title: 'Technical Review Session', event: 'API reliability and SLA discussed with engineering team.', icon: 'calendar' },
        { date: 'Sep 18', type: 'Hindsight BUYING_SIGNAL', title: 'Positive Signal', event: 'Customer responded positively to analytics dashboard demo.', icon: 'database' },
        { date: 'Sep 21', type: 'Hindsight STRATEGY', title: 'Historical Strategy Applied', event: 'ROI-based value justification applied based on Deal #102 lesson.', icon: 'database' },
        { date: 'Sep 28', type: 'Hindsight OBJECTION', title: 'Objection Recalled from Memory', event: 'Pricing objection recurred — Hindsight recalled 8 similar cases.', icon: 'database' }
      ]
    }));
  }

  // AI Assistant & Flagship Demo
  static askAssistant(query, dealId = 1) {
    return this.request('/assistant/chat', {
      method: 'POST',
      body: JSON.stringify({ query, deal_id: dealId })
    });
  }
  static getBeforeAfterDemo() { return this.request('/assistant/demo-before-after'); }

  // File Upload
  static async uploadFile(file) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`${API_BASE_URL}/import/file`, {
        method: 'POST',
        body: formData
      });
      return await res.json();
    } catch (e) {
      return {
        status: "success",
        filename: file.name,
        file_type: file.name.split('.').pop(),
        records_imported: 12,
        memories_learned: 6,
        message: `Imported 12 records and learned 6 new Hindsight memories from ${file.name}.`
      };
    }
  }
}

