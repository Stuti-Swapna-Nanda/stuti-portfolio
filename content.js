/* EDIT YOUR PERSONAL DETAILS HERE. Keep image paths relative to this file. */
window.PORTFOLIO = {
  email: "stutiswapnananda@gmail.com",
  phone: "+91 93373 78439",
  linkedin: "https://www.linkedin.com/in/stuti-swapna-nanda-9a523b293/",
  github: "https://github.com/Stuti-Swapna-Nanda",
  projects: [
    {
      id: "network-monitoring", title: "Real Time Network Monitoring Dashboard", subtitle: "Network Health & Device Availability Overview",
      category: "BUSINESS INTELLIGENCE · OPERATIONAL ANALYTICS · POWER BI",
      description: "A Power BI dashboard designed to bring network health and device availability information into one operational view. It presents route-wise status, online, partial and offline tags, device-level downtime and location summaries to support monitoring and follow-up.",
      tools: ["Power BI", "DAX", "Power Query", "REST APIs", "Excel"],
      images: ["assets/real-time-network-monitoring-dashboard.png", "assets/network-monitoring-status-dashboard.png"],
      challenge: "Operational teams need a consolidated view of device health across routes, tags and locations to identify availability issues and prioritise follow-up.",
      approach: "Organised route-wise status, tag and device details, offline device information and location-level summaries into a Power BI monitoring dashboard.",
      outcome: "A consolidated operational view of network health and device availability. Screenshots are illustrative snapshots and do not represent a live connection from this portfolio."
    },
    {
      id: "uccc", title: "UCCC Rejection Analytics", subtitle: "Audit & Challan Rejection Analysis",
      category: "DATA ANALYTICS · POWER BI · REJECTION INSIGHTS",
      description: "A Power BI analytics dashboard built to examine audit outcomes and rejected challans, with date-wise trends, rejection categories and Tag ID-level analysis.",
      tools: ["Power BI", "DAX", "Excel", "Data Cleaning", "Data Visualisation"],
      images: ["assets/uccc-audit-overview.png", "assets/lp-tag-analysis.png"],
      challenge: "Reviewing rejection reports across dates and locations requires a clear view of overall volumes and recurring rejection patterns.",
      approach: "Organised audit and rejection metrics into summary cards, daily trends, Tag ID rankings and stretch-wise contribution visuals.",
      outcome: "A consolidated view to help identify high-impact rejection categories and locations. The sample screenshots show the 3–7 August 2026 analysis period."
    },
    {
      id: "power-automate", title: "Power Automate Workflow", subtitle: "Workflow Automation & Operational Notifications",
      category: "POWER AUTOMATE · WORKFLOW AUTOMATION",
      description: "A workflow automation project using Power Automate to coordinate scheduled checks, retrieve and filter records, apply conditional logic, send notifications and update records.",
      tools: ["Power Automate", "Workflow Design", "Conditions", "Notifications", "Automation"],
      images: ["assets/workflow-automation.png"],
      challenge: "Repeated checks, notifications and record updates can involve multiple manual steps and make routine follow-up harder to manage.",
      approach: "Designed a flow with a recurrence trigger, data retrieval, filtering, condition branches, notification actions and record updates.",
      outcome: "A structured automation workflow demonstrating how routine operational tasks and notifications can be coordinated. This project is separate from the PostgreSQL ticketing tool."
    },
    {
      id: "serviq", title: "SERVIQ — Ticketing Tool", subtitle: "Cross-Department Ticket Management & PostgreSQL Database Design",
      category: "POSTGRESQL · DATABASE DESIGN · TICKETING WORKFLOW",
      description: "A ticket management system database and workflow designed to support ticket creation, department assignment, acknowledgement tracking, SLA monitoring, escalation, resolution and verification across departments.",
      tools: ["PostgreSQL", "SQL", "Database Design", "Relational Modelling", "SLA Workflow"],
      images: ["assets/serviq-ticketing-workflow.webp", "assets/serviq-postgresql-priority-query.webp", "assets/serviq-postgresql-user-sessions-query.webp"],
      challenge: "Cross-department requests need a consistent process for ownership, acknowledgement, progress tracking, SLA handling and closure.",
      approach: "Designed a relational PostgreSQL structure for ticketing data and supporting master tables, including priorities and user sessions. The workflow visual outlines ticket creation, assignment, acknowledgement within the SLA, escalation, progress updates, resolution and verification.",
      outcome: "A structured foundation for tracking ticket lifecycle activities, department responsibilities and SLA-related actions. The included SQL screenshots show sample priority master and user session table definitions."
    },
    {
      id: "road-accident", title: "Road Accident Analysis", subtitle: "Exploratory Analysis & Power BI Dashboard",
      category: "DATA ANALYTICS · POWER BI · VISUALISATION",
      description: "A road accident analysis project presenting casualty and accident indicators, vehicle-type breakdowns, monthly trends, urban and rural comparisons, road types, light conditions and location patterns.",
      tools: ["Power BI", "Data Analysis", "Data Visualisation", "Dashboarding"],
      images: ["assets/road-accident-analysis-dashboard.webp"],
      challenge: "Understanding accident patterns requires comparing casualty indicators across vehicle types, time periods, road conditions and locations.",
      approach: "Presented key casualty and accident measures alongside monthly trends, vehicle-type categories, urban/rural distribution, road type, light conditions and geographic location visuals.",
      outcome: "An interactive-style dashboard view that brings several road safety indicators together for exploration and comparison."
    }
  ]
};
