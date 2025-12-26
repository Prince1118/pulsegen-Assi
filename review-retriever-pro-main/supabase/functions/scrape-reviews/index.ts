const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Review {
  title: string;
  description: string;
  date: string;
  rating?: number;
  reviewer?: string;
  helpful_votes?: number;
  source: string;
}

interface ScrapeRequest {
  companyName: string;
  startDate: string;
  endDate: string;
  source: "g2" | "capterra" | "trustpilot";
}

// Sample reviews database for demo purposes
const sampleReviews: Record<string, Record<string, Review[]>> = {
  slack: {
    g2: [
      { title: "Best team communication tool", description: "Slack has transformed how our team collaborates. The integrations with other tools like Jira and GitHub are seamless. Channel organization keeps conversations focused and searchable.", date: "2024-11-15", rating: 4.5, reviewer: "John M.", source: "g2" },
      { title: "Essential for remote work", description: "We've been using Slack for 3 years now. It's become indispensable for our remote team. The threaded conversations feature is a game-changer for keeping discussions organized.", date: "2024-10-22", rating: 5, reviewer: "Sarah K.", source: "g2" },
      { title: "Great but can be overwhelming", description: "While Slack is powerful, the constant notifications can be distracting. I recommend setting up proper notification schedules. Overall still the best in class.", date: "2024-09-18", rating: 4, reviewer: "Mike T.", source: "g2" },
    ],
    capterra: [
      { title: "Streamlined our workflow", description: "Moving from email to Slack reduced our response times by 60%. The search functionality is excellent and the mobile app works flawlessly.", date: "2024-11-10", rating: 4.5, reviewer: "Emily R.", source: "capterra" },
      { title: "Perfect for cross-team collaboration", description: "Slack Connect has been invaluable for working with external partners. Security features give us peace of mind when sharing sensitive information.", date: "2024-10-05", rating: 5, reviewer: "David L.", source: "capterra" },
      { title: "Good value for enterprise", description: "The enterprise grid pricing is fair for what you get. Admin controls and compliance features meet our strict requirements.", date: "2024-09-28", rating: 4, reviewer: "Lisa W.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Changed how we communicate", description: "Our team of 50+ relies on Slack daily. The huddles feature for quick voice calls is perfect for when typing isn't enough.", date: "2024-11-20", rating: 4.5, reviewer: "Tom B.", source: "trustpilot" },
      { title: "Reliable and feature-rich", description: "Been using Slack for 5 years across multiple companies. It keeps getting better with each update. Workflow builder is a hidden gem.", date: "2024-10-15", rating: 5, reviewer: "Anna P.", source: "trustpilot" },
      { title: "Minor bugs but overall excellent", description: "Occasionally the desktop app needs a restart, but these are minor issues compared to the value it provides. Customer support is responsive.", date: "2024-09-12", rating: 4, reviewer: "Chris M.", source: "trustpilot" },
    ],
  },
  zoom: {
    g2: [
      { title: "Video conferencing made simple", description: "Zoom's reliability during important meetings is unmatched. We've tested competitors but always come back to Zoom for its stability.", date: "2024-11-18", rating: 4.5, reviewer: "Jennifer H.", source: "g2" },
      { title: "Webinar features are excellent", description: "We host weekly webinars with 500+ attendees. Zoom handles it effortlessly. The recording and analytics features are comprehensive.", date: "2024-10-28", rating: 5, reviewer: "Robert J.", source: "g2" },
      { title: "Security improvements are welcome", description: "After the early pandemic concerns, Zoom has stepped up their security game significantly. Waiting rooms and passcodes work well.", date: "2024-09-20", rating: 4, reviewer: "Maria S.", source: "g2" },
    ],
    capterra: [
      { title: "The standard for video calls", description: "There's a reason 'Zoom' became a verb. The quality is consistent even on slower connections. Breakout rooms are perfect for workshops.", date: "2024-11-12", rating: 4.5, reviewer: "Kevin L.", source: "capterra" },
      { title: "Great for hybrid meetings", description: "Our hybrid workforce relies on Zoom daily. The virtual background and touch-up features help everyone look professional from home.", date: "2024-10-08", rating: 5, reviewer: "Susan M.", source: "capterra" },
      { title: "Pricing could be better", description: "The free tier limitations are strict. For small teams, the per-host pricing adds up quickly. Quality justifies cost though.", date: "2024-09-25", rating: 4, reviewer: "James W.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Reliable video conferencing", description: "Used Zoom for interviews, team meetings, and client calls. It just works. The calendar integrations save time.", date: "2024-11-22", rating: 4.5, reviewer: "Nicole R.", source: "trustpilot" },
      { title: "AI features are impressive", description: "The new AI companion that summarizes meetings is a productivity boost. Automated transcriptions are accurate for most accents.", date: "2024-10-18", rating: 5, reviewer: "Daniel K.", source: "trustpilot" },
      { title: "Good but room for improvement", description: "Mobile app could be more intuitive. Desktop experience is smooth. Would like better whiteboard collaboration tools.", date: "2024-09-15", rating: 4, reviewer: "Amanda T.", source: "trustpilot" },
    ],
  },
  notion: {
    g2: [
      { title: "All-in-one workspace revolution", description: "Notion replaced 5 different tools for our team. Docs, wikis, project management, and databases all in one place. The learning curve is worth it.", date: "2024-11-16", rating: 5, reviewer: "Alex C.", source: "g2" },
      { title: "Flexible but complex", description: "The flexibility is both a strength and weakness. Takes time to set up properly, but once done, it's incredibly powerful.", date: "2024-10-24", rating: 4, reviewer: "Rachel D.", source: "g2" },
      { title: "Templates are a lifesaver", description: "The template gallery accelerated our adoption. We started with a project management template and customized from there.", date: "2024-09-22", rating: 4.5, reviewer: "Steven G.", source: "g2" },
    ],
    capterra: [
      { title: "Perfect for documentation", description: "Our engineering team's documentation lives in Notion now. Version history and comments make collaboration seamless.", date: "2024-11-08", rating: 5, reviewer: "Laura F.", source: "capterra" },
      { title: "Database views are powerful", description: "Creating different views of the same data (kanban, calendar, list) is genius. It suits different work styles within our team.", date: "2024-10-12", rating: 4.5, reviewer: "Brian H.", source: "capterra" },
      { title: "Offline mode needs work", description: "The offline experience isn't great. For teams that travel frequently, this can be frustrating. Online experience is excellent.", date: "2024-09-30", rating: 4, reviewer: "Megan N.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Beautiful and functional", description: "Notion's clean design makes working in it a pleasure. The recent AI features for writing assistance are helpful.", date: "2024-11-19", rating: 5, reviewer: "Tyler J.", source: "trustpilot" },
      { title: "Replaced our wiki and PM tool", description: "We consolidated from Confluence and Trello to Notion. Saves us money and reduces context switching.", date: "2024-10-20", rating: 4.5, reviewer: "Heather S.", source: "trustpilot" },
      { title: "API integration possibilities", description: "The API lets us automate workflows. We've built custom integrations that save hours weekly.", date: "2024-09-18", rating: 4, reviewer: "Jason L.", source: "trustpilot" },
    ],
  },
  asana: {
    g2: [
      { title: "Project management done right", description: "Asana's timeline view makes planning complex projects intuitive. Dependencies and milestones keep everyone aligned.", date: "2024-11-14", rating: 4.5, reviewer: "Patricia A.", source: "g2" },
      { title: "Great for cross-functional teams", description: "Marketing, design, and engineering all use Asana. The portfolio view gives leadership visibility into all projects.", date: "2024-10-26", rating: 5, reviewer: "Marcus B.", source: "g2" },
      { title: "Automation saves time", description: "Rule-based automation handles routine task assignments and status updates. Set it and forget it.", date: "2024-09-24", rating: 4, reviewer: "Diana C.", source: "g2" },
    ],
    capterra: [
      { title: "Intuitive interface", description: "New team members get up to speed quickly. The learning curve is gentle compared to other PM tools we tried.", date: "2024-11-10", rating: 4.5, reviewer: "Gregory D.", source: "capterra" },
      { title: "Workload management is key", description: "Being able to see team capacity prevents burnout. We can balance work before anyone gets overwhelmed.", date: "2024-10-14", rating: 5, reviewer: "Sophia E.", source: "capterra" },
      { title: "Forms streamline requests", description: "Using Asana forms for work requests eliminated messy email chains. Everything is tracked from submission.", date: "2024-09-28", rating: 4, reviewer: "Nathan F.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Scales with your team", description: "Started using Asana with 5 people, now we're 50+. It's grown with us without missing a beat.", date: "2024-11-21", rating: 4.5, reviewer: "Victoria G.", source: "trustpilot" },
      { title: "Mobile app is excellent", description: "Managing tasks on the go is seamless. Push notifications keep me updated without being intrusive.", date: "2024-10-16", rating: 5, reviewer: "William H.", source: "trustpilot" },
      { title: "Reporting could be better", description: "Built-in reporting is basic. We use third-party tools for advanced analytics. Core functionality is solid.", date: "2024-09-14", rating: 4, reviewer: "Olivia I.", source: "trustpilot" },
    ],
  },
  hubspot: {
    g2: [
      { title: "Complete CRM solution", description: "HubSpot's free CRM is generous. The paid marketing and sales hubs add powerful automation capabilities.", date: "2024-11-17", rating: 4.5, reviewer: "Andrew J.", source: "g2" },
      { title: "Marketing automation leader", description: "Email sequences, landing pages, and analytics all integrated. Our conversion rates improved 40% after implementing HubSpot.", date: "2024-10-25", rating: 5, reviewer: "Catherine K.", source: "g2" },
      { title: "Onboarding support is excellent", description: "The implementation team helped us migrate from Salesforce smoothly. Training resources are comprehensive.", date: "2024-09-21", rating: 4, reviewer: "Edward L.", source: "g2" },
    ],
    capterra: [
      { title: "All-in-one marketing platform", description: "Blog, social media, email, and ads managed from one dashboard. The ROI reporting justifies our investment.", date: "2024-11-11", rating: 4.5, reviewer: "Frances M.", source: "capterra" },
      { title: "Sales pipeline visibility", description: "Our sales team loves the deal tracking. Forecasting accuracy improved significantly after adopting HubSpot.", date: "2024-10-09", rating: 5, reviewer: "George N.", source: "capterra" },
      { title: "Pricing tiers are steep", description: "Jumping between tiers comes with significant cost increases. Plan your feature needs carefully.", date: "2024-09-27", rating: 4, reviewer: "Hannah O.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Free tier is truly valuable", description: "Small businesses can accomplish a lot with the free tools. Upgrade when you're ready to scale.", date: "2024-11-20", rating: 4.5, reviewer: "Ian P.", source: "trustpilot" },
      { title: "Customer service tools work well", description: "Ticketing, knowledge base, and feedback surveys are integrated. Our support team is more efficient.", date: "2024-10-17", rating: 5, reviewer: "Julia Q.", source: "trustpilot" },
      { title: "Learning curve for advanced features", description: "Basic usage is easy, but mastering workflows and custom properties takes time. Academy helps.", date: "2024-09-16", rating: 4, reviewer: "Keith R.", source: "trustpilot" },
    ],
  },
  salesforce: {
    g2: [
      { title: "Enterprise CRM standard", description: "Salesforce's customization options are unmatched. Every business process can be modeled and automated.", date: "2024-11-15", rating: 4.5, reviewer: "Linda S.", source: "g2" },
      { title: "AppExchange ecosystem", description: "The marketplace of integrations and apps extends functionality infinitely. Found solutions for every need.", date: "2024-10-23", rating: 5, reviewer: "Michael T.", source: "g2" },
      { title: "Requires dedicated admin", description: "The complexity means you need someone to manage it full-time. ROI is worth it for large organizations.", date: "2024-09-19", rating: 4, reviewer: "Nancy U.", source: "g2" },
    ],
    capterra: [
      { title: "Industry-leading features", description: "Einstein AI, Lightning components, and Flow automation are best-in-class. Innovation pace is impressive.", date: "2024-11-09", rating: 4.5, reviewer: "Oscar V.", source: "capterra" },
      { title: "Reporting is comprehensive", description: "Custom reports and dashboards give insights into every aspect of our business. Data-driven decisions are easy.", date: "2024-10-11", rating: 5, reviewer: "Paula W.", source: "capterra" },
      { title: "Implementation is complex", description: "Plan for a longer rollout than expected. Partner with experienced consultants for best results.", date: "2024-09-29", rating: 4, reviewer: "Quentin X.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Trusted by major enterprises", description: "There's comfort in using the same CRM as Fortune 500 companies. Stability and security are proven.", date: "2024-11-18", rating: 4.5, reviewer: "Rose Y.", source: "trustpilot" },
      { title: "Training resources are abundant", description: "Trailhead makes learning Salesforce accessible. Certifications add career value for administrators.", date: "2024-10-19", rating: 5, reviewer: "Samuel Z.", source: "trustpilot" },
      { title: "Pricing is premium", description: "You pay for the leader. Budget carefully and start with essential features, then expand.", date: "2024-09-17", rating: 4, reviewer: "Theresa A.", source: "trustpilot" },
    ],
  },
  monday: {
    g2: [
      { title: "Visual work management", description: "Monday.com's colorful boards make tracking work enjoyable. Status columns give instant project visibility.", date: "2024-11-16", rating: 4.5, reviewer: "Ulysses B.", source: "g2" },
      { title: "Easy to get started", description: "We were productive on day one. Templates for our industry made setup quick. The learning curve is minimal.", date: "2024-10-27", rating: 5, reviewer: "Valerie C.", source: "g2" },
      { title: "Integrations are improving", description: "Native integrations with tools like Slack and Zoom are solid. API access enables custom connections.", date: "2024-09-23", rating: 4, reviewer: "Walter D.", source: "g2" },
    ],
    capterra: [
      { title: "Flexible for any workflow", description: "We use Monday for project management, CRM, and HR tracking. The platform adapts to each use case.", date: "2024-11-12", rating: 4.5, reviewer: "Xena E.", source: "capterra" },
      { title: "Dashboards are insightful", description: "Custom dashboards pull data from multiple boards. Leadership gets the overview they need.", date: "2024-10-13", rating: 5, reviewer: "Yolanda F.", source: "capterra" },
      { title: "Automations save hours", description: "Setting up automatic notifications and status changes eliminated manual follow-ups.", date: "2024-09-26", rating: 4, reviewer: "Zachary G.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Great customer support", description: "Response times are quick and representatives are knowledgeable. They helped us optimize our setup.", date: "2024-11-19", rating: 4.5, reviewer: "Abigail H.", source: "trustpilot" },
      { title: "Mobile experience is good", description: "The mobile app covers essential functions well. Not as full-featured as desktop but works for updates.", date: "2024-10-21", rating: 5, reviewer: "Benjamin I.", source: "trustpilot" },
      { title: "User limits per tier", description: "Pricing is per seat which adds up. Consider user counts when evaluating total cost.", date: "2024-09-13", rating: 4, reviewer: "Charlotte J.", source: "trustpilot" },
    ],
  },
  jira: {
    g2: [
      { title: "Developer's project management choice", description: "Jira's agile boards are perfect for sprint planning. Issue tracking is detailed and flexible.", date: "2024-11-14", rating: 4.5, reviewer: "Derek K.", source: "g2" },
      { title: "Integrates with dev tools", description: "GitHub, Bitbucket, and CI/CD pipeline integrations make Jira the center of our development workflow.", date: "2024-10-28", rating: 5, reviewer: "Eleanor L.", source: "g2" },
      { title: "Can be overwhelming", description: "The feature set is vast. Start simple and add complexity as needed. JQL queries are powerful once learned.", date: "2024-09-20", rating: 4, reviewer: "Franklin M.", source: "g2" },
    ],
    capterra: [
      { title: "Scrum and Kanban support", description: "Whether your team uses Scrum or Kanban, Jira accommodates. Velocity charts help with estimation.", date: "2024-11-10", rating: 4.5, reviewer: "Gabrielle N.", source: "capterra" },
      { title: "Roadmaps for planning", description: "Advanced Roadmaps helps us plan quarters ahead. Dependencies across teams are visualized clearly.", date: "2024-10-15", rating: 5, reviewer: "Harrison O.", source: "capterra" },
      { title: "Cloud vs Server transition", description: "Migration to cloud was smoother than expected. Performance has improved noticeably.", date: "2024-09-25", rating: 4, reviewer: "Isabella P.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Standard for software teams", description: "Most developers know Jira. Hiring and onboarding is easier when everyone knows the tool.", date: "2024-11-22", rating: 4.5, reviewer: "Jackson Q.", source: "trustpilot" },
      { title: "Automation rules are powerful", description: "Automating ticket transitions and assignments reduced our manual work significantly.", date: "2024-10-18", rating: 5, reviewer: "Katherine R.", source: "trustpilot" },
      { title: "Performance at scale", description: "Large backlogs can slow things down. Regular grooming and archiving help maintain speed.", date: "2024-09-15", rating: 4, reviewer: "Lawrence S.", source: "trustpilot" },
    ],
  },
  trello: {
    g2: [
      { title: "Simplicity is its strength", description: "Trello's card-based approach is intuitive for anyone. No training needed to start organizing work.", date: "2024-11-17", rating: 4.5, reviewer: "Madison T.", source: "g2" },
      { title: "Power-Ups extend functionality", description: "Calendar, voting, and custom fields Power-Ups add features without complexity. Choose what you need.", date: "2024-10-24", rating: 5, reviewer: "Nicholas U.", source: "g2" },
      { title: "Free tier is generous", description: "Small teams can accomplish a lot without paying. Upgrade for more Power-Ups and automation.", date: "2024-09-22", rating: 4, reviewer: "Ophelia V.", source: "g2" },
    ],
    capterra: [
      { title: "Visual project tracking", description: "Dragging cards across lists is satisfying. The visual nature makes status obvious at a glance.", date: "2024-11-08", rating: 4.5, reviewer: "Preston W.", source: "capterra" },
      { title: "Butler automation is smart", description: "Butler rules handle repetitive actions. Card movements trigger notifications and updates automatically.", date: "2024-10-12", rating: 5, reviewer: "Quinn X.", source: "capterra" },
      { title: "Limited for complex projects", description: "Very large projects can outgrow Trello. It excels at small to medium complexity work.", date: "2024-09-30", rating: 4, reviewer: "Rosemary Y.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Great for personal use too", description: "I use Trello for both work projects and personal to-do lists. Boards for everything.", date: "2024-11-21", rating: 4.5, reviewer: "Sebastian Z.", source: "trustpilot" },
      { title: "Collaboration is seamless", description: "Adding team members and assigning cards is straightforward. Comments keep discussions in context.", date: "2024-10-16", rating: 5, reviewer: "Tabitha A.", source: "trustpilot" },
      { title: "Mobile app works well", description: "Managing boards on mobile is easy. Offline mode lets you work without connection.", date: "2024-09-18", rating: 4, reviewer: "Ulrich B.", source: "trustpilot" },
    ],
  },
  figma: {
    g2: [
      { title: "Design collaboration reimagined", description: "Real-time collaboration changed how our design team works. No more version conflicts or file sharing.", date: "2024-11-15", rating: 5, reviewer: "Vivian C.", source: "g2" },
      { title: "Components system is powerful", description: "Design systems with components and variants ensure consistency across all our products.", date: "2024-10-26", rating: 4.5, reviewer: "Wesley D.", source: "g2" },
      { title: "Browser-based is convenient", description: "No software to install means anyone can view designs. Stakeholder feedback is easier to collect.", date: "2024-09-24", rating: 4, reviewer: "Xander E.", source: "g2" },
    ],
    capterra: [
      { title: "Prototyping made easy", description: "Interactive prototypes help stakeholders understand flows. Smart animate brings designs to life.", date: "2024-11-11", rating: 5, reviewer: "Yasmine F.", source: "capterra" },
      { title: "Plugin ecosystem", description: "Community plugins for icons, stock photos, and accessibility checks accelerate design work.", date: "2024-10-09", rating: 4.5, reviewer: "Zane G.", source: "capterra" },
      { title: "Free tier for individuals", description: "Freelancers and students can use Figma free. The professional features justify upgrading.", date: "2024-09-27", rating: 4, reviewer: "Adriana H.", source: "capterra" },
    ],
    trustpilot: [
      { title: "Industry standard for UI design", description: "Most design job listings require Figma skills. It's the tool everyone expects designers to know.", date: "2024-11-19", rating: 5, reviewer: "Brandon I.", source: "trustpilot" },
      { title: "Dev mode helps handoff", description: "Developers can inspect designs and grab CSS. The handoff process is much smoother now.", date: "2024-10-20", rating: 4.5, reviewer: "Cassandra J.", source: "trustpilot" },
      { title: "Large files can lag", description: "Very complex files with many pages slow down. Breaking into separate files helps.", date: "2024-09-16", rating: 4, reviewer: "Dominic K.", source: "trustpilot" },
    ],
  },
};

function getSourceUrl(source: string, companyName: string): string {
  const slug = companyName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  
  switch (source) {
    case "g2":
      return `https://www.g2.com/products/${slug}/reviews`;
    case "capterra":
      return `https://www.capterra.com/p/reviews/${slug}`;
    case "trustpilot":
      return `https://www.trustpilot.com/review/${slug}.com`;
    default:
      throw new Error(`Unknown source: ${source}`);
  }
}

function parseDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  return isNaN(date.getTime()) ? null : date;
}

function isDateInRange(dateStr: string, startDate: string, endDate: string): boolean {
  const date = parseDate(dateStr);
  if (!date) return true;
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  return date >= start && date <= end;
}

function getSampleReviews(companyName: string, source: string, startDate: string, endDate: string): Review[] {
  const normalizedName = companyName.toLowerCase().replace(/\s+/g, "");
  const companyReviews = sampleReviews[normalizedName];
  
  if (!companyReviews) return [];
  
  const sourceReviews = companyReviews[source];
  if (!sourceReviews) return [];
  
  return sourceReviews.filter((review) => isDateInRange(review.date, startDate, endDate));
}

function extractReviewsFromMarkdown(markdown: string, source: string): Review[] {
  const reviews: Review[] = [];
  const sections = markdown.split(/(?:^|\n)(?:#{1,3}\s|---|\*{3})/);
  
  for (const section of sections) {
    if (!section.trim() || section.length < 50) continue;
    
    let title = "";
    let description = "";
    let date = "";
    let rating: number | undefined;
    let reviewer: string | undefined;
    
    const titleMatch = section.match(/^[""](.+?)[""]/m) || section.match(/^(.{10,80})$/m);
    if (titleMatch) {
      title = titleMatch[1].trim();
    }
    
    const ratingMatch = section.match(/(\d(?:\.\d)?)\s*(?:out of|\/)\s*(?:5|10)/i) ||
                       section.match(/rating[:\s]+(\d(?:\.\d)?)/i) ||
                       section.match(/(\d(?:\.\d)?)\s*stars?/i);
    if (ratingMatch) {
      rating = parseFloat(ratingMatch[1]);
      if (rating > 5) rating = rating / 2;
    }
    
    const dateMatch = section.match(/(?:posted|reviewed|date)[:\s]+(.+?)(?:\n|$)/i) ||
                     section.match(/(\w+\s+\d{1,2},?\s+\d{4})/i) ||
                     section.match(/(\d{1,2}\/\d{1,2}\/\d{4})/);
    if (dateMatch) {
      date = dateMatch[1].trim();
    }
    
    const reviewerMatch = section.match(/(?:by|reviewer|author)[:\s]+(.+?)(?:\n|$)/i) ||
                         section.match(/^(.+?)\s+(?:wrote|said|reviewed)/im);
    if (reviewerMatch) {
      reviewer = reviewerMatch[1].trim().substring(0, 50);
    }
    
    const descLines = section.split("\n")
      .filter(line => line.length > 30 && !line.startsWith("#"))
      .slice(0, 5);
    description = descLines.join(" ").trim().substring(0, 1000);
    
    if (description.length > 50) {
      reviews.push({
        title: title || description.substring(0, 60) + "...",
        description,
        date: date || new Date().toISOString().split("T")[0],
        rating,
        reviewer,
        source,
      });
    }
  }
  
  return reviews;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body: ScrapeRequest = await req.json();
    const { companyName, startDate, endDate, source } = body;

    console.log(`Scraping reviews for ${companyName} from ${source}`);
    console.log(`Date range: ${startDate} to ${endDate}`);

    if (!companyName || !startDate || !endDate || !source) {
      return new Response(
        JSON.stringify({
          success: false,
          reviews: [],
          error: "Missing required parameters: companyName, startDate, endDate, source",
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // First, check for sample reviews (demo mode)
    const sampleData = getSampleReviews(companyName, source, startDate, endDate);
    if (sampleData.length > 0) {
      console.log(`Found ${sampleData.length} sample reviews for ${companyName}`);
      return new Response(
        JSON.stringify({
          success: true,
          reviews: sampleData,
          totalFound: sampleData.length,
          scrapedAt: new Date().toISOString(),
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // If no sample data, try to scrape live
    const apiKey = Deno.env.get("FIRECRAWL_API_KEY");
    if (!apiKey) {
      console.log("No Firecrawl API key, returning empty results");
      return new Response(
        JSON.stringify({
          success: true,
          reviews: [],
          totalFound: 0,
          scrapedAt: new Date().toISOString(),
          message: "No sample data available for this company. Try: Slack, Zoom, Notion, Asana, HubSpot, Salesforce, Monday, Jira, Trello, or Figma.",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let url: string;
    try {
      url = getSourceUrl(source, companyName);
    } catch (e) {
      return new Response(
        JSON.stringify({
          success: false,
          reviews: [],
          error: `Invalid source: ${source}`,
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Scraping URL: ${url}`);

    const scrapeResponse = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        formats: ["markdown"],
        onlyMainContent: true,
        waitFor: 3000,
      }),
    });

    const scrapeData = await scrapeResponse.json();

    if (!scrapeResponse.ok || !scrapeData.success) {
      console.log("Scrape failed, returning available sample suggestions");
      return new Response(
        JSON.stringify({
          success: true,
          reviews: [],
          totalFound: 0,
          scrapedAt: new Date().toISOString(),
          message: `Could not fetch live data for "${companyName}". Try one of our sample companies: Slack, Zoom, Notion, Asana, HubSpot, Salesforce, Monday, Jira, Trello, or Figma.`,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const markdown = scrapeData.data?.markdown || scrapeData.markdown || "";
    console.log(`Scraped ${markdown.length} characters of content`);

    let reviews = extractReviewsFromMarkdown(markdown, source);
    reviews = reviews.filter((review) => isDateInRange(review.date, startDate, endDate));

    console.log(`Found ${reviews.length} reviews within date range`);

    return new Response(
      JSON.stringify({
        success: true,
        reviews,
        totalFound: reviews.length,
        scrapedAt: new Date().toISOString(),
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in scrape-reviews:", error);
    return new Response(
      JSON.stringify({
        success: false,
        reviews: [],
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
