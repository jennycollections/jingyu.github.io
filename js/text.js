// ALL WORDS ON THE SITE (English + German) and German translations of project terms.
// The About-page text, button labels and menu names are here. Edit the text between the quotes.
const I18N={en:{home:"Home",about:"About Me",projects:"Projects",notes:"Notes &amp; Insights",contact:"Contact",hero:"Management · Data · Technology",heroTitle:"Hi, I'm <span>Jenny</span>",intro:"I provide data-based solutions for real-world business problems.",explore:"Explore projects ↗",aboutMe:"About me",aboutTitle:"Connecting Business And Technology",aboutIntro:"A short introduction to my academic background, interests and analytical toolkit.",about1:"I studied Management &amp; Digital Technology at the Technical University of Munich (TUM), where I built a solid foundation for end-to-end data analysis.",about2:"I'm interested in traditional analytical tools and emerging generative AI technologies, especially where analytical work can support business understanding and decision-making.",about3:"This website is a collection of projects. Each project page documents the objective, methodology, findings, report and available sources.",education:"Education",focus:"Focus",methods:"Methods",location:"Location",eduValue:"M.Sc. Management &amp; Digital Technology · TUM",focusValue:"Business &amp; Data Analytics",methodsValue:"Statistical analysis · ML",locationValue:"Germany",projectLibrary:"Projects",projectTitle:"Selecting Your Interesting Works",industry:"Industry",allIndustries:"All industries",method:"Analytical Approach",allMethods:"All approaches",software:"Tools &amp; Technologies",allSoftware:"All tools",clear:"Clear all filters ↺",one:"project",many:"projects",filtered:"filtered results",sorted:"A–Z by project name",none:"No matching projects",noneHelp:"Try removing one of the filters or clear all filters.",back:"← Back to all projects",objective:"Project objective",approach:"Approach &amp; methodology",findings:"Findings &amp; conclusions",resources:"Project resources",resourceIntro:"Open the dataset, notebook and project report.",report:"Project report",code:"Source code",later:"add link later",notesKicker:"Notes &amp; Insights",notesTitle:"Learning for Life",notesIntro:"Ideas from ongoing learning, data practice and industry developments.",notesEmpty:"No notes published yet.",notesEmptyHelp:"New learning notes and industry perspectives will appear here.",noteBack:"← Back to all notes",contactTitle:"Let's Connect",contactIntro:"",contactStrong:"",contactText:"For professional opportunities, project discussions or collaboration, email me at <a class=\"email-address\" href=\"mailto:jingyuhan.de@gmail.com\">jingyuhan.de@gmail.com</a>.",email:"Email me ↗",footer:"Built with HTML, CSS &amp; JavaScript · GitHub Pages"},de:{home:"Startseite",about:"Über mich",projects:"Projekte",notes:"Notizen &amp; Einblicke",contact:"Kontakt",hero:"Management · Daten · Technologie",heroTitle:"Hi, I'm <span>Jenny</span>",intro:"Ich biete datenbasierte Lösungen für reale geschäftliche Herausforderungen.",explore:"Projekte ansehen ↗",aboutMe:"Über mich",aboutTitle:"Connecting Business And Technology",aboutIntro:"Ein kurzer Einblick in meinen akademischen Hintergrund, meine Interessen und meine analytischen Kenntnisse.",about1:"Ich habe Management &amp; Digital Technology an der Technischen Universität München (TUM) studiert und dabei eine solide Grundlage für End-to-End-Datenanalysen aufgebaut.",about2:"Ich interessiere mich sowohl für klassische Analysewerkzeuge als auch für neue generative KI-Technologien, insbesondere wenn Analysen das Geschäftsverständnis und Entscheidungen unterstützen.",about3:"Diese Website ist eine Sammlung von Projekten. Jede Projektseite dokumentiert Zielsetzung, Methodik, Ergebnisse sowie verfügbare Berichte und Quellen.",education:"Ausbildung",focus:"Schwerpunkt",methods:"Methoden",location:"Standort",eduValue:"M.Sc. Management &amp; Digital Technology · TUM",focusValue:"Business &amp; Data Analytics",methodsValue:"Statistische Analyse · ML",locationValue:"Deutschland",projectLibrary:"Projekte",projectTitle:"Wählen Sie interessante Projekte aus",industry:"Branche",allIndustries:"Alle Branchen",method:"Analysemethode",allMethods:"Alle Methoden",software:"Tools &amp; Technologien",allSoftware:"Alle Tools",clear:"Filter zurücksetzen ↺",one:"Projekt",many:"Projekte",filtered:"gefilterte Ergebnisse",sorted:"Alphabetisch nach Projektnamen",none:"Keine passenden Projekte",noneHelp:"Entfernen Sie einen Filter oder setzen Sie alle Filter zurück.",back:"← Zurück zur Projektübersicht",objective:"Projektziel",approach:"Vorgehensweise &amp; Methodik",findings:"Ergebnisse &amp; Schlussfolgerungen",resources:"Projektmaterialien",resourceIntro:"Datensatz, Notebook und Projektbericht öffnen.",report:"Projektbericht",code:"Quellcode",later:"Link folgt",notesKicker:"Notizen &amp; Einblicke",notesTitle:"Lebenslanges Lernen",notesIntro:"Gedanken aus kontinuierlichem Lernen, Datenpraxis und Branchenentwicklungen.",notesEmpty:"Noch keine Beiträge veröffentlicht.",notesEmptyHelp:"Neue Lernnotizen und Branchenperspektiven erscheinen hier.",noteBack:"← Zurück zu allen Beiträgen",contactTitle:"Let's Connect",contactIntro:"",contactStrong:"",contactText:"Für berufliche Möglichkeiten, fachlichen Austausch oder eine Zusammenarbeit erreichen Sie mich per E-Mail unter <a class=\"email-address\" href=\"mailto:jingyuhan.de@gmail.com\">jingyuhan.de@gmail.com</a>.",email:"E-Mail senden ↗",footer:"Erstellt mit HTML, CSS &amp; JavaScript · GitHub Pages"}};
const TERM_DE={"Notizen & Insights":"Notizen & Einblicke","Retail & Consumer":"Einzelhandel & Konsumgüter","M&A":"Fusionen & Übernahmen","Collateral":"Kreditsicherheiten","Parcel Operations":"Paketlogistik","Logistics Strategy":"Logistikstrategie","Routing Planning":"Routenplanung","Statistical Analysis":"Statistische Analyse","Descriptive Statistics":"Deskriptive Statistik","Machine Learning":"Maschinelles Lernen","Process Analytics":"Prozessanalyse","Operations Research & Optimization":"Operations Research & Optimierung","Simulation":"Simulation","Strategic & Qualitative Analysis":"Strategische & qualitative Analyse","Random Forest":"Random Forest","NumPy":"NumPy","tidyverse":"tidyverse","ggplot2":"ggplot2","dplyr":"dplyr","tidymodels":"tidymodels","Retail":"Einzelhandel","General Business":"Allgemeine Wirtschaft","Technology":"Technologie","Finance":"Finanzwesen","Automotive":"Automobil","Food & Beverage":"Lebensmittel & Getränke","Public Sector":"Öffentlicher Sektor","Government":"Verwaltung","Mergers & Acquisitions":"Fusionen & Übernahmen","Logistics":"Logistik","Supply Chain":"Lieferkette","Healthcare":"Gesundheitswesen","EDA":"Explorative Datenanalyse","A/B Testing":"A/B-Test","Hypothesis Testing":"Hypothesentests","Control Group Analysis":"Kontrollgruppenanalyse","Process Mining":"Process Mining","Process Discovery":"Prozesserkennung","Conformance Checking":"Konformitätsprüfung","Performance Analysis":"Leistungsanalyse","OLS":"OLS","Greedy Heuristic":"Greedy-Heuristik","Multi-Objective Optimization":"Mehrzieloptimierung","Feature Engineering":"Feature Engineering","Hyperparameter Tuning":"Hyperparameteroptimierung","Deep Reinforcement Learning":"Deep Reinforcement Learning","Reward Design":"Reward Design","PESTEL Analysis":"PESTEL-Analyse","Trend Analysis":"Trendanalyse","Scenario Planning":"Szenarioplanung","Strategic Analysis":"Strategische Analyse","Segmentation":"Segmentierung","Descriptive Analytics":"Deskriptive Analyse","Machine Learning":"Maschinelles Lernen","Model Evaluation":"Modellbewertung","Time Series":"Zeitreihenanalyse","Time Series Forecasting":"Zeitreihenprognose","Exponential Smoothing":"Exponentielle Glättung","STL Decomposition":"STL-Zerlegung","forecast":"forecast","Classification":"Klassifikation","Optimization":"Optimierung","Regression":"Regression","Python":"Python","Pandas":"Pandas","Scikit-learn":"Scikit-learn","SQL":"SQL","SciPy":"SciPy","Stata":"Stata","Excel":"Excel","Disco":"Disco","PM4Py":"PM4Py","Random Forest":"Random Forest","Logistic Regression":"Logistische Regression","XGBoost":"XGBoost","TensorFlow":"TensorFlow","Optuna":"Optuna","CARLA":"CARLA","Gym":"Gym","Stable-Baselines3":"Stable-Baselines3","Trend Analysis":"Trendanalyse","Regression Analysis":"Regressionsanalyse","Decision Tree":"Entscheidungsbaum","Neural Networks":"Neuronale Netze","Reinforcement Learning":"Bestärkendes Lernen","Time Series Analysis":"Zeitreihenanalyse","Data Cleaning":"Datenbereinigung","Diagnostic Analytics":"Diagnostische Analyse","Predictive Analytics":"Prädiktive Analyse","Prescriptive Analytics":"Präskriptive Analyse","DQN":"DQN","PPO":"PPO","Meta Horizon Worlds":"Meta Horizon Worlds"};
// User-selected positioning and strengths shown on the Home/About pages.
I18N.en.hero = "Data-Driven · AI-Powered · Management";
I18N.de.hero = "Data-Driven · AI-Powered · Management";
I18N.en.education = "End-to-End Data Analysis";
I18N.en.eduValue = "Data collection · Data cleaning · EDA · Visualisation";
I18N.en.focus = "Ownership";
I18N.en.focusValue = "Work independently and ask for support when needed.";
I18N.en.methods = "Multi-Task Management";
I18N.en.methodsValue = "Manage multiple projects and priorities in parallel.";
I18N.en.location = "";
I18N.en.locationValue = "";
I18N.de.education = "End-to-End-Datenanalyse";
I18N.de.eduValue = "Datenerhebung · Datenbereinigung · EDA · Visualisierung";
I18N.de.focus = "Eigenverantwortung";
I18N.de.focusValue = "Selbstständig arbeiten und bei Bedarf Unterstützung einholen.";
I18N.de.methods = "Management mehrerer Aufgaben";
I18N.de.methodsValue = "Mehrere Projekte und Prioritäten parallel koordinieren.";
I18N.de.location = "";
I18N.de.locationValue = "";

I18N.en.aboutTitle="I turn business questions into data-backed decisions.";
I18N.en.about1="I ranked in approximately the top 0.5% of 130,000 candidates in China's National College Entrance Examination (Gaokao) and completed my master's degree at the Technical University of Munich (TUM) at the age of 25.";
I18N.en.about2="My focus is on digital business process optimization and AI-driven workflow automation, with the goal of reducing manual work and delivering measurable improvements in operational efficiency.";
I18N.en.about3="I work independently, ask for support when needed, and manage several projects in parallel.";
I18N.de.aboutTitle="Ich mache aus Geschäftsfragen datenbasierte Entscheidungen.";
I18N.de.about1="Bei der chinesischen Hochschulaufnahmeprüfung (Gaokao) gehörte ich zu den besten rund 0,5 % von 130.000 Teilnehmenden. Mit 25 Jahren schloss ich mein Masterstudium an der Technischen Universität München (TUM) ab.";
I18N.de.about2="Mein Schwerpunkt liegt auf der digitalen Optimierung von Geschäftsprozessen und der KI-gestützten Workflow-Automatisierung. Mein Ziel ist es, manuelle Arbeit zu reduzieren und messbare Effizienzsteigerungen zu erzielen.";
I18N.de.about3="Ich arbeite eigenständig, hole bei Bedarf Unterstützung ein und koordiniere mehrere Projekte parallel.";
I18N.en.statProjects="Data projects";I18N.en.statIndustries="Industries";I18N.en.statApproaches="Analytics approaches";I18N.en.statTools="Tools &amp; technologies";
I18N.de.statProjects="Datenprojekte";I18N.de.statIndustries="Branchen";I18N.de.statApproaches="Analyseansätze";I18N.de.statTools="Tools &amp; Technologien";

I18N.en.aboutCardRole="M.Sc. Management &amp; Digital Technology · TUM";I18N.en.aboutCardPlace="Based in Germany";I18N.en.aboutTimelineTitle="Education &amp; experience";I18N.en.aboutToolsTitle="Toolkit";
I18N.de.aboutCardRole="M.Sc. Management &amp; Digital Technology · TUM";I18N.de.aboutCardPlace="Standort: Deutschland";I18N.de.aboutTimelineTitle="Ausbildung &amp; Erfahrung";I18N.de.aboutToolsTitle="Toolkit";
I18N.en.statYears="Years of experience";I18N.en.statMethods="Methods &amp; techniques";I18N.de.statYears="Jahre Erfahrung";I18N.de.statMethods="Methoden &amp; Techniken";



// About-page Bento modules. The two project outcomes remain visible instead of rotating.
Object.assign(I18N.en, {
  priceCategory: "Predictive analytics",
  priceMetric: "R² score",
  priceTitle: "Used Car Price Prediction",
  priceSubtitle: "Random Forest Regression",
  workflowCategory: "Process optimization",
  workflowMetric: "Processing time",
  workflowTitle: "Data Workflow Optimization",
  workflowSubtitle: "82 min → 10 min",
  educationCategory: "Education",
  universityName: "Technical University of Munich"
});
Object.assign(I18N.de, {
  priceCategory: "Prädiktive Analytik",
  priceMetric: "R²-Wert",
  priceTitle: "Gebrauchtwagenpreis-Prognose",
  priceSubtitle: "Random-Forest-Regression",
  workflowCategory: "Prozessoptimierung",
  workflowMetric: "Verarbeitungszeit",
  workflowTitle: "Optimierung des Datenworkflows",
  workflowSubtitle: "82 Min. → 10 Min.",
  educationCategory: "Ausbildung",
  universityName: "Technische Universität München"
});
