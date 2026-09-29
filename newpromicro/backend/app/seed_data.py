import json
from datetime import datetime, timedelta

from sqlalchemy.orm import Session
from sqlalchemy import text

from backend.app.routers.auth import hash_password
from backend.app.models import (
    UserDB,
    AccountDB,
    ContactDB,
    DealDB,
    MeetingDB,
    ObjectionDB,
    CompetitorDB,
    CommitmentDB,
    OutcomeDB,
    HindsightMemoryDB
)


def seed_database(db: Session, force_reset: bool = True):
    """
    Seeds database with realistic demo data per specification:
    20 Accounts, 50 Contacts, 30 Deals, 100 Meetings,
    50+ Objections, 20 Competitors, 100+ Commitments,
    100+ Outcomes, 200+ Hindsight memories.
    """

    # =========================================================
    # DATABASE MIGRATION
    # =========================================================

    # Add password_hash column to existing databases if missing.
    # This keeps existing DealMind data intact.
    columns = db.execute(
        text("PRAGMA table_info(users)")
    ).fetchall()

    column_names = [column[1] for column in columns]

    if "password_hash" not in column_names:
        db.execute(
            text("ALTER TABLE users ADD COLUMN password_hash VARCHAR")
        )
        db.commit()

    # =========================================================
    # OPTIONAL FORCE RESET
    # =========================================================

    if force_reset:
        db.query(HindsightMemoryDB).delete()
        db.query(OutcomeDB).delete()
        db.query(CommitmentDB).delete()
        db.query(ObjectionDB).delete()
        db.query(CompetitorDB).delete()
        db.query(MeetingDB).delete()
        db.query(DealDB).delete()
        db.query(ContactDB).delete()
        db.query(AccountDB).delete()
        db.query(UserDB).delete()
        db.commit()

    # =========================================================
    # UPDATE EXISTING USERS
    # =========================================================

    # If users already exist from an older version of the database,
    # give them the default demo password.
    existing_users = db.query(UserDB).all()

    if existing_users:
        for user in existing_users:
            if not user.password_hash:
                user.password_hash = hash_password("demo1234")

        db.commit()

    # =========================================================
    # CHECK IF DATABASE IS ALREADY SEEDED
    # =========================================================

    if db.query(AccountDB).count() > 0:
        return {
            "status": "already_seeded",
            "accounts": db.query(AccountDB).count()
        }

    # =========================================================
    # 1. CREATE DEFAULT USERS
    # =========================================================

    users = [
        UserDB(
            name="Alex Morgan",
            email="alex.morgan@dealmind.io",
            role="Account Executive",
            password_hash=hash_password("demo1234")
        ),
        UserDB(
            name="Samantha Reed",
            email="samantha.reed@dealmind.io",
            role="Sales Manager",
            password_hash=hash_password("demo1234")
        ),
        UserDB(
            name="Jordan Lee",
            email="jordan.lee@dealmind.io",
            role="BDR",
            password_hash=hash_password("demo1234")
        )
    ]

    db.add_all(users)
    db.commit()

    # =========================================================
    # 2. SEED 20 ACCOUNTS
    # =========================================================

    account_names = [
        ("Acme Corporation", "Enterprise Software", "acme.com", "Tier 1"),
        ("TechNova Systems", "Cloud Infrastructure", "technova.io", "Tier 1"),
        ("GlobalSoft Enterprise", "Financial Services", "globalsoft.com", "Tier 1"),
        ("CloudWorks Networks", "Telecommunications", "cloudworks.com", "Tier 2"),
        ("DataSphere Analytics", "Big Data / AI", "datasphere.ai", "Tier 1"),
        ("FinEdge Solutions", "Fintech", "finedge.com", "Tier 2"),
        ("HealthPlus Digital", "Healthcare Tech", "healthplus.org", "Tier 2"),
        ("RetailPro Global", "E-Commerce", "retailpro.com", "Tier 2"),
        ("NexusTech Labs", "Cybersecurity", "nexustech.io", "Tier 1"),
        ("Apex Dynamics", "Manufacturing Tech", "apexdynamics.com", "Tier 3"),
        ("OmniMedia Group", "Digital Media", "omnimedia.com", "Tier 3"),
        ("Vanguard Security", "Defense & Cyber", "vanguardsec.com", "Tier 1"),
        ("Starlight Energy", "Clean Energy", "starlight.energy", "Tier 2"),
        ("Hyperion Capital", "Investment Banking", "hyperioncap.com", "Tier 1"),
        ("Synergy Logistics", "Supply Chain", "synergylogistics.com", "Tier 2"),
        ("Beacon Health", "Medical Devices", "beaconhealth.io", "Tier 3"),
        ("Orbital Systems", "Aerospace Tech", "orbitalsys.com", "Tier 1"),
        ("Velocity Bio", "Biotech", "velocitybio.com", "Tier 2"),
        ("Quantum Finance", "Quantitative Trading", "quantumfin.com", "Tier 1"),
        ("Horizon Retail", "Consumer Retail", "horizonretail.com", "Tier 3")
    ]

    accounts = []

    for name, ind, web, tier in account_names:
        acc = AccountDB(
            name=name,
            industry=ind,
            website=web,
            tier=tier
        )
        accounts.append(acc)

    db.add_all(accounts)
    db.commit()

    # =========================================================
    # 3. SEED 50 CONTACTS
    # =========================================================

    contacts_data = [
        ("Sarah Johnson", "CFO", "High", "Pricing predictability & annual ROI", accounts[0].id),
        ("David Miller", "CTO", "High", "API reliability & SLA uptime", accounts[0].id),
        ("Robert Chen", "VP Engineering", "High", "Security documentation & SSO", accounts[0].id),
        ("Emily Davis", "Director Procurement", "Medium", "Payment terms & discounts", accounts[0].id),
        ("Marcus Vance", "Chief Risk Officer", "High", "SOC 2 Type II compliance", accounts[0].id),

        ("Elena Rostova", "VP Infrastructure", "High", "Multi-region fallback", accounts[1].id),
        ("Brian Taylor", "Head of DevOps", "Medium", "CI/CD integration complexity", accounts[1].id),
        ("Rachel Green", "Director of IT", "Medium", "License seat flexibility", accounts[1].id),

        ("Michael Chang", "Chief Technology Officer", "High", "Legacy system compatibility", accounts[2].id),
        ("Victoria Sterling", "VP Operations", "High", "Onboarding timeline", accounts[2].id),
        ("Daniel Kim", "Lead Enterprise Architect", "High", "Data sovereignty in EU", accounts[2].id),
    ]

    for i in range(12, 51):
        acc_idx = i % len(accounts)

        roles = [
            "VP Sales",
            "Director Analytics",
            "Head of Security",
            "CFO",
            "CTO",
            "Procurement Lead",
            "Product Owner"
        ]

        concerns = [
            "ROI justification",
            "Integration overhead",
            "Competitor pricing",
            "Security audit",
            "Implementation time"
        ]

        contacts_data.append(
            (
                f"Contact {i} User",
                roles[i % len(roles)],
                "High" if i % 2 == 0 else "Medium",
                concerns[i % len(concerns)],
                accounts[acc_idx].id
            )
        )

    contacts = []

    for name, role, inf, conc, acc_id in contacts_data:
        c = ContactDB(
            name=name,
            role=role,
            influence=inf,
            primary_concern=conc,
            account_id=acc_id,
            memory_count=4
        )
        contacts.append(c)

    db.add_all(contacts)
    db.commit()

    # =========================================================
    # 4. SEED 20 COMPETITORS
    # =========================================================

    competitors_data = [
        (
            "Competitor X",
            "Lower pricing ($120k/yr)",
            "Basic CRM & reporting",
            "Aggressive discounting in mid-market",
            "Cheap upfront",
            "Lacks real-time deal memory & predictive risk",
            18
        ),
        (
            "Competitor Y",
            "Premium ($250k/yr)",
            "Full enterprise suite",
            "Market leader position",
            "Strong brand awareness",
            "Rigid contracts & slow feature deployment",
            12
        ),
        (
            "Competitor Z",
            "Usage-based ($0.10/call)",
            "Lightweight meeting logger",
            "Simple self-serve product",
            "Easy setup",
            "No long-term deal memory or strategy reflection",
            8
        ),
        (
            "Legacy CRM Corp",
            "Per-seat ($150/user)",
            "Traditional CRM database",
            "Entrenched ecosystem",
            "Existing integration",
            "Manual data entry burden & zero deal intelligence",
            15
        )
    ]

    for i in range(5, 21):
        competitors_data.append(
            (
                f"Competitor {chr(65 + i)}",
                f"${100 + i * 5}k/yr",
                f"Feature set {i}",
                f"Positioning {i}",
                f"Strength {i}",
                f"Weakness {i}",
                (i * 3) % 15
            )
        )

    competitors = []

    for name, pr, feat, pos, strg, wk, mc in competitors_data:
        comp = CompetitorDB(
            name=name,
            pricing_info=pr,
            features=feat,
            positioning=pos,
            strengths=strg,
            weaknesses=wk,
            mention_count=mc
        )
        competitors.append(comp)

    db.add_all(competitors)
    db.commit()

    # =========================================================
    # 5. SEED 30 DEALS
    # =========================================================

    deals_data = [
        (
            "Acme Enterprise Platform",
            185000,
            "Negotiation",
            80,
            accounts[0].id,
            "At Risk",
            json.dumps(["Pricing", "Competitor", "Security"])
        ),
        (
            "TechNova Cloud Core",
            240000,
            "Proposal",
            70,
            accounts[1].id,
            "Healthy",
            json.dumps(["Integration"])
        ),
        (
            "GlobalSoft Enterprise License",
            450000,
            "Discovery",
            50,
            accounts[2].id,
            "Neutral",
            json.dumps(["Budget", "Legacy System"])
        ),
        (
            "CloudWorks Multi-Region",
            120000,
            "Negotiation",
            85,
            accounts[3].id,
            "Healthy",
            json.dumps(["Pricing"])
        ),
        (
            "DataSphere AI Agent Rollout",
            310000,
            "Closed Won",
            100,
            accounts[4].id,
            "Healthy",
            json.dumps(["ROI", "Success"])
        ),
        (
            "FinEdge Payment Gateway Integration",
            95000,
            "Closed Lost",
            0,
            accounts[5].id,
            "At Risk",
            json.dumps(["Price Discounting Failed"])
        ),
        (
            "HealthPlus HIPAA Analytics",
            210000,
            "Proposal",
            60,
            accounts[6].id,
            "Neutral",
            json.dumps(["Security"])
        ),
        (
            "RetailPro Omni-Channel Engine",
            165000,
            "Discovery",
            40,
            accounts[7].id,
            "Healthy",
            json.dumps(["Features"])
        ),
        (
            "NexusTech Defense Operations",
            520000,
            "Negotiation",
            75,
            accounts[8].id,
            "At Risk",
            json.dumps(["Competitor X", "Security"])
        ),
        (
            "Apex Dynamics Smart Factory",
            88000,
            "Qualified",
            30,
            accounts[9].id,
            "Healthy",
            json.dumps(["Timing"])
        )
    ]

    for i in range(11, 31):
        acc_idx = i % len(accounts)

        stages = [
            "Lead",
            "Qualified",
            "Discovery",
            "Proposal",
            "Negotiation",
            "Closed Won",
            "Closed Lost"
        ]

        stg = stages[i % len(stages)]

        health = (
            "At Risk"
            if i % 4 == 0
            else ("Neutral" if i % 3 == 0 else "Healthy")
        )

        val = 75000 + (i * 12500)

        prob = (
            100
            if stg == "Closed Won"
            else (
                0
                if stg == "Closed Lost"
                else 20 + (i * 3) % 70
            )
        )

        deals_data.append(
            (
                f"{accounts[acc_idx].name} Expansion",
                val,
                stg,
                prob,
                accounts[acc_idx].id,
                health,
                json.dumps(
                    ["Pricing" if i % 2 == 0 else "Competitor"]
                )
            )
        )

    deals = []

    for name, val, stg, prob, acc_id, health, sigs in deals_data:
        d = DealDB(
            name=name,
            value=val,
            stage=stg,
            probability=prob,
            account_id=acc_id,
            health=health,
            signals=sigs,
            owner_name="Alex Morgan",
            expected_close_date="Oct 15, 2026",
            last_activity="2 days ago"
        )

        deals.append(d)

    db.add_all(deals)
    db.commit()

    # =========================================================
    # 6. SEED 100 MEETINGS & NOTES
    # =========================================================

    meetings = []

    sample_notes = [
        "Sarah from Acme said the pricing is higher than Competitor X. David from engineering is concerned about API reliability. They need security documentation before final approval. They liked our analytics dashboard. We agreed to send the security documents by Friday.",

        "Met with VP Engineering Elena. Reviewed cloud multi-region deployment. They confirmed budget approval if we provide 99.99% uptime SLA.",

        "Discovery call with Michael Chang at GlobalSoft. Discussed legacy Oracle CRM migration. CFO requested ROI breakdown before proceeding to proposal stage.",

        "Negotiation round 2 with CloudWorks. Competitor Y offered 15% discount. We countered with multi-year ROI lock and free onboarding services."
    ]

    for i in range(1, 101):
        deal_idx = (i - 1) % len(deals)
        d = deals[deal_idx]

        m = MeetingDB(
            deal_id=d.id,
            account_id=d.account_id,
            title=f"Customer Meeting #{i} — {d.name}",
            date=(
                datetime.now() - timedelta(days=i * 2)
            ).strftime("%b %d, %Y"),
            time="10:00 AM",
            participants="Sarah (CFO), David (CTO), Alex Morgan (AE)",
            agenda="Contract review, pricing discussion, and technical SLA verification.",
            notes=sample_notes[i % len(sample_notes)],
            summary="Key stakeholders reviewed terms. Pricing and security documentation remain open requirements.",
            decisions="Agreed to review updated SLA terms and security packet by Friday.",
            objections_raised="Pricing concern raised by CFO; API reliability questioned by engineering.",
            commitments_made="Deliver security documentation by Friday; schedule follow-up CTO sync.",
            next_steps="Send security docs, draft ROI presentation.",
            outcome="Pending security sign-off"
        )

        meetings.append(m)

    db.add_all(meetings)
    db.commit()

    # =========================================================
    # 7. SEED 50+ OBJECTIONS
    # =========================================================

    objections = []

    obj_types = [
        "Pricing",
        "Security",
        "Features",
        "Integration",
        "Reliability",
        "Implementation",
        "Competition",
        "Timing",
        "Budget",
        "ROI"
    ]

    for i in range(1, 55):
        deal_idx = i % len(deals)
        otype = obj_types[i % len(obj_types)]

        desc = (
            f"Customer raised concern regarding "
            f"{otype.lower()} during deal evaluation."
        )

        resp = (
            "ROI-based explanation"
            if i % 2 == 0
            else "Discount & feature comparison"
        )

        outc = (
            "Resolved"
            if i % 3 == 0
            else ("Lost" if i % 5 == 0 else "Unresolved")
        )

        ob = ObjectionDB(
            deal_id=deals[deal_idx].id,
            account_id=deals[deal_idx].account_id,
            type=otype,
            description=desc,
            response_strategy=resp,
            outcome=outc
        )

        objections.append(ob)

    db.add_all(objections)
    db.commit()

    # =========================================================
    # 8. SEED 100+ COMMITMENTS
    # =========================================================

    commitments = []

    comm_titles = [
        (
            "Send security documentation packet",
            "Alex Morgan",
            "Friday",
            "Open"
        ),
        (
            "Schedule CTO technical sync on API reliability",
            "Alex Morgan",
            "Oct 02",
            "In Progress"
        ),
        (
            "Prepare annual ROI justification model",
            "Alex Morgan",
            "Oct 03",
            "Completed"
        ),
        (
            "Provide Competitor X feature comparison matrix",
            "Jordan Lee",
            "Oct 05",
            "Open"
        ),
        (
            "Deliver SOC 2 Type II audit compliance report",
            "Samantha Reed",
            "Sep 25",
            "Overdue"
        )
    ]

    for i in range(1, 105):
        t, o, d, s = comm_titles[i % len(comm_titles)]
        deal_idx = i % len(deals)

        c = CommitmentDB(
            deal_id=deals[deal_idx].id,
            meeting_id=meetings[i % len(meetings)].id,
            title=f"{t} (#{i})",
            owner=o,
            due_date=d,
            status=s
        )

        commitments.append(c)

    db.add_all(commitments)
    db.commit()

    # =========================================================
    # 9. SEED 100+ OUTCOMES & LESSONS
    # =========================================================

    outcomes = []

    for i in range(1, 105):
        deal_idx = i % len(deals)

        result = "Won" if i % 3 != 0 else "Lost"

        strat = (
            "ROI-based justification"
            if i % 2 == 0
            else "Discounting & price negotiation"
        )

        lesson = (
            "Quantifying customer savings before pricing discussion "
            "yields 85% higher win rate."
            if result == "Won"
            else
            "Discounting without ROI alignment led customer to demand "
            "further concessions and stall."
        )

        outc = OutcomeDB(
            deal_id=deals[deal_idx].id,
            type=deals[deal_idx].stage,
            description=(
                f"Deal evaluated against "
                f"{competitors[i % len(competitors)].name}."
            ),
            strategy_used=strat,
            result=result,
            lessons_learned=lesson
        )

        outcomes.append(outc)

    db.add_all(outcomes)
    db.commit()

    # =========================================================
    # 10. SEED 200+ PERSISTENT HINDSIGHT MEMORIES
    # =========================================================

    memories = []

    # ---------------------------------------------------------
    # Specific Acme Memories
    # ---------------------------------------------------------

    acme_id = accounts[0].id
    acme_deal_id = deals[0].id

    acme_mems = [
        (
            "deal:1",
            acme_id,
            acme_deal_id,
            contacts[0].id,
            meetings[0].id,
            "PRICING",
            "Acme CFO (Sarah) raised concern that annual contract price is higher than Competitor X.",
            "Meeting — Sep 21",
            "High"
        ),
        (
            "deal:1",
            acme_id,
            acme_deal_id,
            contacts[1].id,
            meetings[0].id,
            "OBJECTION",
            "Acme engineering lead (David) expressed concern regarding API uptime & reliability during peak load.",
            "Meeting — Sep 21",
            "High"
        ),
        (
            "deal:1",
            acme_id,
            acme_deal_id,
            contacts[2].id,
            meetings[0].id,
            "REQUIREMENT",
            "Acme requires complete security documentation packet before final contract sign-off.",
            "Meeting — Sep 24",
            "High"
        ),
        (
            "deal:1",
            acme_id,
            acme_deal_id,
            None,
            meetings[0].id,
            "COMPETITOR",
            "Competitor X is currently being actively evaluated by Acme procurement.",
            "Meeting — Sep 28",
            "High"
        ),
        (
            "deal:1",
            acme_id,
            acme_deal_id,
            None,
            meetings[0].id,
            "BUYING_SIGNAL",
            "Acme team gave very strong positive feedback on real-time analytics dashboard.",
            "Meeting — Sep 20",
            "Medium"
        ),
        (
            "deal:1",
            acme_id,
            acme_deal_id,
            None,
            meetings[0].id,
            "COMMITMENT",
            "Security documentation delivery committed to Acme by Friday.",
            "Meeting — Sep 28",
            "High"
        ),
        (
            "global",
            None,
            None,
            None,
            None,
            "STRATEGY",
            "ROI-based pricing explanation successfully handled similar enterprise pricing objections in 8 historical deals.",
            "Deal #102 Outcome",
            "High"
        ),
        (
            "global",
            None,
            None,
            None,
            None,
            "LESSON",
            "Early CFO engagement with predictable annual pricing model prevents late-stage deal stalling.",
            "Historical Outcome Analysis",
            "High"
        )
    ]

    for scope, acc_id, d_id, c_id, m_id, cat, content, src, imp in acme_mems:

        mem = HindsightMemoryDB(
            scope=scope,
            account_id=acc_id,
            deal_id=d_id,
            contact_id=c_id,
            meeting_id=m_id,
            category=cat,
            content=content,
            source=src,
            importance=imp
        )

        memories.append(mem)

    # ---------------------------------------------------------
    # General Seed Memories
    # ---------------------------------------------------------

    categories = [
        "FACT",
        "OBJECTION",
        "REQUIREMENT",
        "STAKEHOLDER",
        "COMPETITOR",
        "PRICING",
        "COMMITMENT",
        "FOLLOW_UP",
        "BUYING_SIGNAL",
        "RISK",
        "STRATEGY",
        "OUTCOME",
        "LESSON",
        "PREFERENCE"
    ]

    for i in range(9, 210):

        d_idx = i % len(deals)
        acc_idx = i % len(accounts)

        cat = categories[i % len(categories)]

        imp = "High" if i % 2 == 0 else "Medium"

        content = (
            f"Historical deal observation #{i}: "
            f"{cat} logged for {accounts[acc_idx].name}. "
            f"Relevant for strategy reflection."
        )

        src = f"Meeting #{i % 100 + 1} — Sep 2026"

        mem = HindsightMemoryDB(
            scope=f"deal:{deals[d_idx].id}",
            account_id=accounts[acc_idx].id,
            deal_id=deals[d_idx].id,
            contact_id=contacts[i % len(contacts)].id,
            meeting_id=meetings[i % len(meetings)].id,
            category=cat,
            content=content,
            source=src,
            importance=imp
        )

        memories.append(mem)

    db.add_all(memories)
    db.commit()

    # =========================================================
    # RESULT
    # =========================================================

    return {
        "status": "success",
        "accounts": len(accounts),
        "contacts": len(contacts),
        "deals": len(deals),
        "meetings": len(meetings),
        "objections": len(objections),
        "competitors": len(competitors),
        "commitments": len(commitments),
        "outcomes": len(outcomes),
        "memories": len(memories)
    }