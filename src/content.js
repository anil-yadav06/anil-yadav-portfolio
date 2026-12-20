const projects = [
{ id:"clipkart", type:"BI dashboards", title:"ClipKart Sales Dashboard", metric:"1,000", unit:"practice orders", description:"A 2024 Power BI dashboard tracking sales, average order value, and performance across products and cities.", tools:["Power BI","Power Query","DAX"], url:"https://github.com/anil-yadav06/anil-yadav06/tree/main/projects/clipkart", question:"Which months, products and cities contributed most to sales?", method:"Cleaned the practice orders in Power Query, wrote DAX measures for core KPIs, and used slicers to connect the overview to product and city views.", takeaway:"The report makes it possible to drill from the annual total into the drivers of monthly sales without leaving the dashboard.", image:"/assets/clipkart.webp", alt:"ClipKart Power BI report showing sales KPIs, regional comparisons, and the 2024 monthly revenue trend", theme:"mint" },
{ id:"employee-attrition", type:"SQL & Python", title:"Employee Attrition Analysis", metric:"39.35%", unit:"flagged as having left", description:"A Python-to-MySQL workflow and Excel report for employee attrition in a practice dataset.", tools:["Python","MySQL","Excel"], url:"https://github.com/anil-yadav06/employee-attrition-analysis", question:"How does recorded attrition vary by location?", method:"Cleaned 2,765 records in Python, loaded them into MySQL, then used Excel to visualize the comparisons.", takeaway:"1,088 records were flagged as having left. The analysis compares groups and does not establish what caused departures.", theme:"blue" },
{ id:"telecom", type:"SQL & Python", title:"Telecom Customer Churn", metric:"7,043", unit:"customer records", description:"Exploratory analysis of customer churn by tenure and service characteristics.", tools:["Python","pandas","Seaborn"], url:"https://github.com/anil-yadav06/Telecom-Customer-Churn-Analysis", question:"Where is churn concentrated across tenure groups?", method:"Grouped customers by tenure and measured churn within each group rather than comparing raw counts.", takeaway:"Churn was 47.4% in the 0–12 month group versus 9.5% in the 49–72 month group in this dataset.", theme:"purple" },
{ id:"vrinda", type:"BI dashboards", title:"Vrinda Store Retail Analysis", metric:"₹1.97 cr", unit:"delivered sales", description:"An Excel retail dashboard separating delivered sales from total order value.", tools:["Excel","PivotTables","Slicers"], url:"https://github.com/anil-yadav06/anil-yadav06/tree/main/projects/vrinda-store", question:"How much of 2022 order value came from delivered orders?", method:"Counted 28,471 distinct orders, checked order statuses, and built drilldowns with PivotTables and slicers.", takeaway:"Delivered orders accounted for ₹1.97 crore in sales, compared with ₹2.12 crore in total order value.", image:"/assets/vrinda-dashboard.png", imageWidth:1608, imageHeight:687, alt:"Vrinda Store’s 2022 Excel dashboard, showing 28,471 distinct orders, ₹1.97 crore in delivered sales, and breakdowns by state, channel, and order status", theme:"amber" },
{ id:"restaurants", type:"SQL & Python", title:"Restaurant Data Analysis", metric:"9,551", unit:"restaurant records", description:"Cognifyz internship project exploring cuisines, pricing and online delivery across 15 countries.", tools:["Python","pandas","Matplotlib"], url:"https://github.com/anil-yadav06/Restaurant-Data-Analysis", question:"How do ratings differ by delivery availability across markets?", method:"Excluded unrated listings from the ratings comparison and evaluated global and India subsets separately.", takeaway:"Delivery-enabled restaurants averaged 3.38 versus 3.47 overall, but 3.37 versus 3.34 in India. These are descriptive comparisons, not causal effects.", theme:"mint" },
{ id:"legalmind", type:"Applied AI", title:"LegalMind AI", metric:"Group", unit:"capstone · in development", description:"A legal document assistant prototype for question answering and document review.", tools:["Python","FastAPI","Streamlit","OCR","RAG"], question:"How can users retrieve relevant passages from legal documents?", method:"The capstone explores OCR for scanned uploads, retrieval-augmented answers and document analysis. My work has focused on upload and document processing and supporting backend APIs.", takeaway:"It is a student prototype, not a production service or a substitute for legal advice.", theme:"purple" }
];

const caseStories = {
  "clipkart": {
    "intro": "I built this Power BI report to answer a practical question: if sales moved in 2024, could I tell which months, products, or cities were behind the change?",
    "context": "Personal portfolio project · 2024 practice data",
    "facts": [
      [
        "1,000",
        "practice orders"
      ],
      [
        "6.16M",
        "total revenue shown"
      ],
      [
        "2,469",
        "units sold"
      ]
    ],
    "sections": [
      [
        "The report I built",
        "I prepared the order data in Power Query and used DAX to calculate revenue, orders, units sold, and average order value. I put the monthly trend beside the product and city breakdowns so the annual total was a starting point, not the whole answer."
      ],
      [
        "What stood out",
        "August led at about 0.64M in revenue, compared with about 0.40M in June. Chennai led the cities shown at roughly 1.4M. Phone ranked first in the product table, at 837,621."
      ],
      [
        "One detail worth checking",
        "The product table shows five products, so its subtotal is not the same as the dashboard’s total revenue. The practice data doesn’t specify a currency, so I’ve kept the figures in the original units. You can open the PBIX in Power BI Desktop without refreshing the data."
      ]
    ],
    "links": [
      [
        "Download the Power BI report",
        "https://raw.githubusercontent.com/anil-yadav06/anil-yadav06/main/projects/clipkart/clipkart.pbix"
      ]
    ],
    "recommendation": [
      "Investigate the sales dip",
      "I would break down June against August by product and city, then check whether fewer orders or a lower average order value explained the gap. That tells a retail team where to investigate rather than simply reporting that revenue changed."
    ],
    "visual": {
      "src": "/assets/clipkart.webp",
      "w": 1280,
      "h": 719,
      "alt": "Original ClipKart Power BI report with monthly revenue, city and product breakdowns",
      "caption": "Original Power BI report · 2024 practice data"
    }
  },
  "employee-attrition": {
    "intro": "I wanted to compare employee attrition across locations without relying on raw departure counts alone. A location with more employees can have more departures even if its attrition rate is lower.",
    "context": "Personal portfolio project · Python, MySQL and Excel",
    "facts": [
      [
        "2,765",
        "cleaned records"
      ],
      [
        "1,088",
        "records marked as having left"
      ],
      [
        "39.35%",
        "overall share marked as left"
      ]
    ],
    "sections": [
      [
        "From the source file to Excel",
        "I cleaned the records in Python, loaded them into MySQL, and used Excel to visualize the location comparisons. The process kept the cleaned data and the reporting workbook separate, so I could trace the figures back to the SQL results."
      ],
      [
        "How to read the headline number",
        "Of the 2,765 cleaned records, 1,088 were marked as having left. That comes to 39.35% across the dataset. When comparing locations, I’d read each location’s percentage alongside its headcount rather than rank locations by departures alone."
      ],
      [
        "What this analysis can answer",
        "The report shows where the recorded departure rates differ. It doesn’t explain why employees left. For a follow-up, I’d check whether those differences persist when comparing employees with similar tenure and roles."
      ]
    ],
    "recommendation": [
      "Prioritize an HR follow-up",
      "Pune had the highest rate among the three substantial locations (408 of 801 records). I would review tenure, role, and exit-feedback data before choosing interventions. Track changes in comparable groups rather than assuming a location caused departures."
    ],
    "visual": {
      "src": "/assets/employee-attrition.svg",
      "w": 900,
      "h": 450,
      "alt": "Pune 50.94% of 801, Bangalore 35.01% of 1171, New Delhi 34.09% of 792",
      "caption": "Chart created from the project README’s cleaned-record counts; Mumbai (one record) omitted"
    }
  },
  "telecom": {
    "intro": "I used the telecom dataset to see where churn was concentrated. I focused on rates within groups, because the number of customers who leave can be misleading if one group is larger than another.",
    "context": "Exploratory analysis · Customer retention",
    "facts": [
      [
        "7,043",
        "customer records"
      ],
      [
        "1,869",
        "customers who churned"
      ],
      [
        "26.54%",
        "overall churn rate"
      ]
    ],
    "sections": [
      [
        "Getting the comparisons right",
        "I converted TotalCharges to a numeric field before plotting it, then grouped customers by tenure. For each tenure band, I divided the number who churned by the number of customers in that same band. I used the same idea when comparing contract types and support services."
      ],
      [
        "Newer customers had higher churn",
        "The rate was 47.44% for customers in their first 12 months, compared with 9.51% for customers at 49–72 months. The contract breakdown also showed a wide gap: 42.71% for month-to-month contracts and 2.83% for two-year contracts."
      ],
      [
        "Where I’d look next",
        "I’d compare newer customers on similar contracts and check whether the tenure gap still holds. These results are useful for choosing where to investigate, but they don’t show that switching a customer to a longer contract would reduce churn."
      ]
    ],
    "table": {
      "caption": "Churn by tenure in the practice dataset",
      "header": [
        "Tenure (months)",
        "Customers",
        "Churned",
        "Churn rate"
      ],
      "rows": [
        [
          "0–12",
          "2,186",
          "1,037",
          "47.44%"
        ],
        [
          "13–24",
          "1,024",
          "294",
          "28.71%"
        ],
        [
          "25–48",
          "1,594",
          "325",
          "20.39%"
        ],
        [
          "49–72",
          "2,239",
          "213",
          "9.51%"
        ]
      ]
    },
    "recommendation": [
      "Test a retention intervention",
      "Start with customers in their first year, particularly those on month-to-month plans. Test onboarding or proactive support with a comparable control group; track churn and support cost rather than treating the observed association as causal."
    ],
    "visual": {
      "src": "/assets/telecom-tenure.png",
      "w": 1196,
      "h": 811,
      "alt": "Churn rates by tenure: 47.4%, 28.7%, 20.4%, 9.5%",
      "caption": "Chart from the project repository · churn rate within each tenure group"
    }
  },
  "vrinda": {
    "intro": "I built this Excel dashboard to review Vrinda Store’s 2022 orders. The key decision was to report delivered sales separately, rather than count returned and cancelled orders as revenue.",
    "context": "Personal portfolio project · 2022 practice data",
    "facts": [
      [
        "28,471",
        "distinct orders"
      ],
      [
        "31,047",
        "order lines"
      ],
      [
        "₹1.97 cr",
        "delivered sales"
      ]
    ],
    "sections": [
      [
        "Two different counts",
        "The data has one row per order line, and one order can cover several lines. I counted 28,471 distinct orders from 31,047 lines. I kept the status analysis at line level because 214 orders had different statuses across their lines."
      ],
      [
        "What the dashboard showed",
        "Delivered sales totaled ₹1,97,10,544. Total order value across all statuses was ₹2,11,76,377. March led delivered sales at about ₹18.26 lakh. Amazon made up 35.5% of order lines; that figure is not its share of revenue or distinct orders."
      ],
      [
        "What you can review",
        "I corrected 29 misspelled channel entries before grouping them and used PivotTables, charts, and slicers in the original workbook. The screenshot shows that dashboard. The downloadable version has summary tables and charts, but no individual orders, customer IDs, or original slicers."
      ]
    ],
    "links": [
      [
        "Download the summary Excel workbook",
        "https://raw.githubusercontent.com/anil-yadav06/anil-yadav06/main/projects/vrinda-store/vrinda-store-public.xlsx"
      ]
    ],
    "recommendation": [
      "Review fulfillment before expanding sales",
      "I would compare returned and cancelled order lines by channel and category, then check delivered revenue and fulfillment rates together. March’s strong delivered sales is a useful planning signal, but one year is not enough to establish seasonality."
    ],
    "visual": {
      "src": "/assets/vrinda-dashboard.png",
      "w": 1608,
      "h": 687,
      "alt": "Original Vrinda Store Excel dashboard showing distinct orders, delivered sales, order value and breakdown of order lines",
      "caption": "Original Excel dashboard · Vrinda Store Annual Report 2022"
    }
  },
  "restaurants": {
    "intro": "During my Cognifyz internship, I explored a restaurant listings dataset. One question I checked was whether restaurants offering online delivery had different ratings, and whether the answer changed when I looked only at India.",
    "context": "Cognifyz IT Solutions internship · June–July 2026",
    "facts": [
      [
        "9,551",
        "restaurant listings"
      ],
      [
        "15",
        "countries in the dataset"
      ],
      [
        "7,403",
        "listings with a positive rating"
      ]
    ],
    "sections": [
      [
        "What I included",
        "I used pandas to prepare the listings and Matplotlib and Seaborn to explore cuisines, prices, and delivery. I kept all 9,551 listings for counts, but excluded the 2,148 zero ratings when comparing averages because those entries marked unrated restaurants."
      ],
      [
        "The comparison changed by market",
        "Across all rated listings, restaurants offering delivery averaged 3.38, compared with 3.47 without delivery. In India alone, the averages were 3.37 and 3.34 respectively. The difference was small in both comparisons, and its direction changed."
      ],
      [
        "Why I separated the results",
        "India represents 8,652 of the 9,551 listings. I wouldn’t use the pooled average to describe the global restaurant market, or the ratings comparison to claim that offering delivery changes a restaurant’s rating."
      ]
    ],
    "links": [
      [
        "Open the analysis notebook",
        "https://github.com/anil-yadav06/Restaurant-Data-Analysis/blob/main/Restaurant_Data_Analysis.ipynb"
      ]
    ],
    "recommendation": [
      "Benchmark locally before changing delivery strategy",
      "Compare restaurants in the same city, price band and cuisine. For any proposed delivery change, measure orders, customer experience and costs in a controlled trial. Ratings alone do not establish profitability or the effect of delivery."
    ],
    "visual": {
      "src": "/assets/restaurant-pricing.png",
      "w": 1677,
      "h": 1749,
      "alt": "Restaurant price range distribution: low 46.5%, medium 32.6%, high 14.7%, luxury 6.1%",
      "caption": "Chart from the project repository · share of listings by price range"
    }
  },
  "legalmind": {
    "intro": "LegalMind AI is a final-year group capstone. We’re building a prototype that lets someone upload a legal document and ask questions about it. My part is the document-processing workflow, not the entire application.",
    "context": "Final-year group capstone · Prototype in development",
    "facts": [
      [
        "OCR",
        "scanned document text"
      ],
      [
        "RAG",
        "retrieval-based responses"
      ],
      [
        "FastAPI",
        "backend interfaces"
      ]
    ],
    "sections": [
      [
        "What I worked on",
        "My scope covers document uploads, extracting text from scanned files, processing document types such as FIRs and notices, and supporting the backend APIs. The team uses Streamlit for the interface and explores retrieval-augmented generation to answer questions from relevant text."
      ],
      [
        "What matters in this workflow",
        "A scan can be incomplete or hard to read. That matters before the model answers anything: if the text extraction misses a clause, retrieval may miss it too. I’d judge the upload workflow on whether the relevant passage was extracted and found, not just on whether the answer sounds convincing."
      ],
      [
        "Where it stands",
        "This is a student prototype, not a production legal service. I’m not presenting it as legal advice or claiming a measured accuracy result. A useful next test would check a readable scan, a poor-quality scan, and a question the document can’t answer."
      ]
    ],
    "recommendation": [
      "Validate the document workflow",
      "Before expanding the prototype, I would check OCR text against readable and poor-quality sample documents, whether retrieval finds the relevant passage, and whether the system admits when the answer is unavailable. Use synthetic documents and review results with a qualified supervisor."
    ],
    "visual": {
      "src": "/assets/legalmind-workflow.svg",
      "w": 900,
      "h": 380,
      "alt": "Concept workflow: document upload, OCR or text extraction, retrieval, and prototype answer; document processing highlighted",
      "caption": "Illustrative workflow of the group prototype · not a product screenshot"
    }
  }
};
