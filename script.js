'use strict';

const chapters = [
  {number:'01',category:'INTRODUCTION',title:'What happens when work cannot be found?',shortTitle:'Understanding unemployment',image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85',alt:'Colleagues collaborating in an office',intro:'Unemployment occurs when people want to work, are able to work, and are looking for a job but cannot find one.',paragraphs:['The Philippine Statistics Authority defines an unemployed person as someone who is 15 years old and above, available for work, and actively seeking work.','It is both an economic and a social issue. Without employment, people can struggle to earn income, support their families, and maintain financial stability.'],facts:['Wants and is available to work','Is actively seeking employment','Cannot find a job'],source:'Philippine Statistics Authority (2020), definition of “Unemployed.”'},
  {number:'02',category:'THE BIG PICTURE',title:'A labor-market issue with human consequences.',shortTitle:'More than an economic statistic',image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',alt:'A quiet modern office workspace',intro:'Unemployment affects more than a person’s work status. It can influence income, family responsibilities, and the wider economy.',paragraphs:['When people cannot find work, they may have difficulty paying for basic necessities and meeting everyday responsibilities.','At a wider level, fewer people earning and spending can affect household consumption and business activity. The effects can reach beyond the individual who is unemployed.'],facts:['Individual financial hardship','Pressure on families and households','Consequences for economic activity'],source:'Supplied research document; BusinessWorld (2026).'},
  {number:'03',category:'CURRENT FIGURES / SEPTEMBER',title:'September 2026: 2.86 million Filipinos jobless.',shortTitle:'The September snapshot',image:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',alt:'High-rise buildings representing the economy and labor market',intro:'The supplied report cites a 5.4% unemployment rate in September 2026, higher than the 3.8% recorded a year earlier.',stats:[['2.86M','JOBLESS FILIPINOS · SEPTEMBER 2026'],['5.4%','UNEMPLOYMENT RATE · SEPTEMBER 2026'],['3.8%','COMPARISON · SEPTEMBER 2025']],paragraphs:['These figures show the scale of the issue reported for September 2026. The year-on-year comparison in the source document indicates an increase in the unemployment rate.'],callout:'These are September figures. They are presented separately from the August figures in the next chapter.',source:'Cabuenas (2026), GMA News Online, November 6, 2026.'},
  {number:'04',category:'CURRENT FIGURES / AUGUST',title:'August: the rate fell, but remained above last year.',shortTitle:'The August comparison',image:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',alt:'Rows of desks in an office',intro:'The research document reports that unemployment decreased from July to August 2026, while remaining higher than August 2025.',stats:[['6.0%','JULY 2026 RATE'],['5.3%','AUGUST 2026 RATE'],['2.77M','UNEMPLOYED · AUGUST 2026'],['2.03M','UNEMPLOYED · AUGUST 2025'],['3.9%','AUGUST 2025 RATE']],paragraphs:['The number of unemployed individuals declined to 2.77 million in August 2026. However, it remained above the 2.03 million recorded in August 2025.','The month-to-month decrease and the year-on-year comparison describe two different comparisons. Both are important to understanding the reported situation.'],source:'Philippine Statistics Authority (2026); BusinessWorld (2026), as listed in the supplied research document.'},
  {number:'05',category:'CAUSES / OPPORTUNITY',title:'The number of job seekers can outpace available positions.',shortTitle:'Limited job opportunities',image:'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85',alt:'People in a professional meeting',intro:'Jobs may be created, but not always quickly enough to accommodate a growing number of people seeking work.',paragraphs:['The research identifies limited job opportunities as a major factor. When available positions cannot keep up with the number of job seekers, competition for employment increases.','Fresh graduates may face particular difficulty when the labor market cannot absorb the growing number of new applicants.'],facts:['Not enough openings for all job seekers','Greater competition for available positions','Fresh graduates can face a difficult entry into the labor market'],source:'Romero-Alcazar (2026), Daily Tribune; Manila Bulletin Newsroom (2026).'},
  {number:'06',category:'CAUSES / EDUCATION & SKILLS',title:'A qualification on paper does not always match the job.',shortTitle:'Education and skills mismatch',image:'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85',alt:'Students studying together at a table',intro:'Some applicants may not meet the educational qualifications or specific skills that employers require.',paragraphs:['Educational barriers can limit access to positions that require particular qualifications. Applicants may be excluded when they do not meet those requirements.','A skills mismatch happens when the knowledge and abilities of job seekers do not align with the skills needed for available jobs.'],facts:['Educational requirements can restrict access','Applicants’ skills may not match job requirements','Relevant training and labor-market information matter'],source:'Supplied research document; World Bank (2017); International Labour Organization (2023); OECD (2021).'},
  {number:'07',category:'CAUSES / WORK & ECONOMY',title:'Experience requirements and a slower economy add pressure.',shortTitle:'Experience and economic slowdown',image:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85',alt:'A professional reviewing documents at a desk',intro:'The first job can be difficult to secure when employers prefer experienced applicants. A slowdown can make hiring more difficult across the labor market.',paragraphs:['Many companies prefer applicants who already have work experience. This can make it harder for graduates to obtain their first position and begin their careers.','When economic growth slows, businesses may be less willing to expand or hire. At the same time, more people entering the labor force can increase competition for available jobs.'],facts:['Experience requirements can disadvantage first-time applicants','Slower growth can discourage business expansion and hiring','A growing workforce increases competition for jobs'],source:'Supplied research document; International Labour Organization (2026); World Bank (2026).'},
  {number:'08',category:'EFFECTS / INDIVIDUALS',title:'The cost is measured in more than income.',shortTitle:'The impact on individuals',image:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',alt:'An empty office workspace',intro:'Losing a regular source of income can make everyday life less secure and make personal goals harder to reach.',paragraphs:['Unemployed individuals may struggle to afford basic necessities and meet financial responsibilities.','The supplied research also identifies stress, anxiety, and loss of confidence as challenges associated with unemployment.'],facts:['Difficulty meeting basic needs','Reduced financial independence','Stress and loss of confidence'],source:'Supplied research document; International Monetary Fund (2010).'},
  {number:'09',category:'EFFECTS / FAMILIES',title:'One person’s unemployment can affect an entire household.',shortTitle:'The pressure on families',image:'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85',alt:'Family spending time together at home',intro:'When household income falls, families may find it harder to cover everyday expenses and provide for one another.',paragraphs:['Families may struggle to pay for food, education, electricity, healthcare, and other daily needs. Parents may find it difficult to provide for their children.','Financial pressure can affect household stability and may contribute to conflict within the family.'],facts:['Daily expenses become harder to manage','Education and other family needs may be affected','Financial pressure can create household difficulties'],source:'Supplied research document; Ciaschi & Neidhöfer (2024).'},
  {number:'10',category:'EFFECTS / FINANCIAL STABILITY',title:'Without steady income, planning becomes harder.',shortTitle:'Financial stability and security',image:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85',alt:'A person reviewing household finances and paperwork',intro:'A lack of stable income can leave individuals and families more exposed to unexpected expenses.',paragraphs:['People may need to rely on savings or financial support from others when they do not have regular earnings.','Unemployment can increase the risk of debt and poverty. It can also make it harder to prepare for emergencies and future expenses.'],facts:['Greater reliance on savings or outside support','Increased risk of debt and poverty','Less ability to prepare for emergencies'],source:'Supplied research document; Ciaschi & Neidhöfer (2024); International Monetary Fund (2010).'},
  {number:'11',category:'EFFECTS / NATIONAL ECONOMY',title:'When purchasing power falls, businesses can feel it too.',shortTitle:'The wider economic impact',image:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',alt:'City buildings representing business and economic activity',intro:'Unemployment can reduce purchasing power, lower demand for goods and services, and affect business activity.',paragraphs:['When people have less income, they may spend less. Reduced demand can affect business sales and slow business growth.','Unemployment also means that a country is not fully using its available workforce, which can slow economic development.'],facts:['Lower household purchasing power','Potentially lower demand and business sales','Available workers are not fully utilized'],source:'BusinessWorld (2026); supplied research document; World Bank (2026).'},
  {number:'12',category:'MEDIA / INFORMATION',title:'Information can turn a search into an opportunity.',shortTitle:'The role of media and information',image:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85',alt:'A person using a laptop to access information',intro:'Media and information platforms can help job seekers discover vacancies, connect with employers, and understand employment trends.',paragraphs:['Social media platforms such as Facebook and LinkedIn allow users to discover job openings, build professional networks, and receive employment updates.','Job websites such as Indeed and JobStreet provide searchable listings where applicants can review qualifications and submit applications. News platforms share information about hiring trends, business expansions, and industries offering opportunities.'],facts:['SOCIAL MEDIA — networking and employment updates','JOB WEBSITES — vacancy listings and applications','NEWS PLATFORMS — hiring trends and industry developments'],source:'Supplied research document; Laukkarinen (2023).'},
  {number:'13',category:'CONCLUSION',title:'Employment is more than earning a living. It is the chance to build one.',shortTitle:'Beyond the numbers',image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85',alt:'Colleagues working together in a shared workspace',intro:'Unemployment is not simply a percentage in a report. It is a challenge that reaches individuals, families, businesses, and the country as a whole.',paragraphs:['The figures show the scale of the issue, while its causes reveal how limited opportunities, educational barriers, skills mismatch, experience requirements, and economic conditions can make finding work difficult.','Addressing unemployment requires more accessible opportunities, relevant skills and education, and reliable information that helps people connect with available work.'],callout:'Because employment is not only about having a job. It is about having the opportunity to support a family, build stability, and contribute to society.',facts:['Expand access to meaningful work opportunities','Connect education and skills with labor-market needs','Make trustworthy employment information accessible'],source:'Synthesis of the supplied research document.'},
  {number:'14',category:'REFERENCES / FURTHER READING',title:'Research behind the presentation.',shortTitle:'Sources and further reading',image:'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85',alt:'Notebook and research materials on a desk',intro:'The following references were included in the supplied research document. Repeated entries have been consolidated for readability.',references:[
    ['BusinessWorld. (2026, October 8). Unemployment rate hits 5.3% in August. Metrobank Wealth Insights.','https://wealthinsights.metrobank.com.ph/news/unemployment-rate-hits-5-3-in-august'],
    ['Cabuenas, J. V. D. (2026, November 6). PH unemployment climbs to 5.4% in September 2026, jobless Filipinos at 2.86M. GMA News Online.','https://www.gmanetwork.com/news/money/economy/1008493/ph-unemployment-climbs-to-5-4-in-september-2026-jobless-filipinos-at-2-86m/story/'],
    ['Manila Bulletin Newsroom. (2026, August 6). Fresh graduates struggle as June unemployment rises to 2.59 million. Manila Bulletin.','https://mb.com.ph/2026/08/06/fresh-graduates-struggle-as-june-unemployment-rises-to-259-million'],
    ['Philippine Statistics Authority. (2020, April 27). Unemployed.','https://psa.gov.ph/content/unemployed'],
    ['Romero-Alcazar, M. B. (2026, November 6). Nearly 900,000 more Filipinos jobless. Daily Tribune.','https://tribune.net.ph/2026/11/06/nearly-900000-more-filipinos-jobless'],
    ['Philippine Statistics Authority. (2026). Unemployment rate declined to 5.3 percent in August 2026.','https://psa.gov.ph/content/unemployment-rate-declined-53-percent-august-2026'],
    ['Acosta, P., Igarashi, T., Olfindo, R., & Rutkowski, J. (2017). Developing socioemotional skills for the Philippines’ labor market. World Bank.','https://doi.org/10.1596/978-1-4648-1191-3'],
    ['International Labour Organization. (2023, February 17). Maximizing Philippine labour market intelligence for local skills needs.','https://www.ilo.org/resource/article/maximizing-philippine-labour-market-intelligence-local-skills-needs'],
    ['Villanueva, J. E. B. (2020). Addressing youth unemployment in the Philippines: A policy analysis of JobStart and Enterprise-led Learning Networks (ELLN). Institute for Labor Studies.','https://ils.dole.gov.ph/issue-papers-2/addressing-youth-unemployment-in-the-philippines-a-policy-analysis-of-jobstart-and-enterprise-led-learning-networks-elln/'],
    ['World Bank. (n.d.). Report highlights for labor market review report.','https://www.worldbank.org/en/country/philippines/publication/report-highlights-for-labor-market-review-report'],
    ['Bayudan-Dacuycuy, C., & Dacuycuy, L. (2021). Labor market structures, pay gap, and skills in the Philippines. Philippine Institute for Development Studies.','https://doi.org/10.62986/dp2021.28'],
    ['Skinner, A., Osgood, N. D., Occhipinti, J. A., Song, Y. J. C., & Hickie, I. B. (2023). Unemployment and underemployment are causes of suicide. Science Advances, 9(28), eadg3758.',null],
    ['Kuzior, A. (2022). Technological unemployment in the perspective of Industry 4.0. Virtual Economics, 5(1), 7–23.',null],
    ['Fauziana, H., Wardhana, A. K., & Rusgianto, S. (2022). The effect of education, income, unemployment, and poverty toward the Gini ratio in member of OIC countries. Daengku: Journal of Humanities and Social Sciences Innovation, 2(2), 181–191.',null],
    ['Ciaschi, M., & Neidhöfer, G. (2024). Job loss and household labor supply adjustments in developing countries: Evidence from Argentina. The World Bank Economic Review, 38(3), 558–579.','https://doi.org/10.1093/wber/lhad041'],
    ['International Labour Organization. (2026, November 25). Philippines needs more and better jobs to sustain poverty reduction, ILO study finds.','https://www.ilo.org/resource/news/philippines-needs-more-and-better-jobs-sustain-poverty-reduction-ilo-study'],
    ['International Monetary Fund. (2010). The human cost of recessions: Assessing it, reducing it.','https://www.elibrary.imf.org/view/journals/004/2010/017/article-A001-en.xml'],
    ['World Bank. (2026, June 4). Philippines can end poverty and build a middle-class society by 2040—but only with urgent reforms.','https://www.worldbank.org/en/news/press-release/2026/06/04/philippines-can-end-poverty-and-build-a-middle-class-society-by-2040-but-only-with-urgent-reforms'],
    ['Laukkarinen, M. (2023). Social media as a place to see and be seen: Exploring factors affecting job attainment via social media. The Information Society, 39(4), 199–212.','https://doi.org/10.1080/01972243.2023.2199418'],
    ['Organisation for Economic Co-operation and Development. (2021). OECD Skills Outlook 2021: Learning for life.','https://www.oecd.org/en/publications/oecd-skills-outlook-2021_0ae365b4-en.html']
  ],source:'Bibliography transcribed and consolidated from the supplied six-page PDF.'}
];

const grid = document.getElementById('chapterGrid');
const presentation = document.getElementById('presentation');
const viewerContent = document.getElementById('viewerContent');
const aboutOverlay = document.getElementById('aboutOverlay');
const ui = {
  counter: document.getElementById('slideCounter'), progress: document.getElementById('progressFill'),
  category: document.getElementById('slideCategory'), previous: document.getElementById('previousSlide'),
  next: document.getElementById('nextSlide'), close: document.getElementById('closePresentation'),
  about: document.getElementById('aboutBtn'), closeAbout: document.getElementById('closeAbout')
};
let activeIndex = 0;
let lastFocusedElement = null;
let previousBodyOverflow = '';
let activeDialog = null;

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[character]);
const pad = (value) => String(value).padStart(2, '0');

function renderCards() {
  const fragment = document.createDocumentFragment();
  chapters.forEach((chapter, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'chapter-card';
    card.setAttribute('aria-label', `Open chapter ${chapter.number}: ${chapter.shortTitle}`);
    card.innerHTML = `<span class="card-image"><img src="${escapeHTML(chapter.image)}" alt="${escapeHTML(chapter.alt)}" loading="lazy" decoding="async"><span class="card-overlay" aria-hidden="true"><span>OPEN CHAPTER ↗</span></span></span><span class="card-meta"><span>${chapter.number} / ${escapeHTML(chapter.category)}</span><span class="card-arrow" aria-hidden="true">↗</span></span><span class="card-title">${escapeHTML(chapter.shortTitle)}</span>`;
    card.addEventListener('click', () => openChapter(index));
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
}

function renderReferences(references) {
  return `<ol class="reference-list">${references.map(([citation, url]) => `<li>${escapeHTML(citation)}${url ? ` <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">Read source ↗</a>` : ''}</li>`).join('')}</ol>`;
}

function renderChapter(index) {
  const chapter = chapters[index];
  const stats = chapter.stats ? `<div class="stat-grid">${chapter.stats.map(([value, label]) => `<div class="stat-card"><strong class="stat-value">${escapeHTML(value)}</strong><span class="stat-label">${escapeHTML(label)}</span></div>`).join('')}</div>` : '';
  const paragraphs = (chapter.paragraphs || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('');
  const facts = chapter.facts ? `<ul class="fact-list">${chapter.facts.map((fact, itemIndex) => `<li><b>${pad(itemIndex + 1)}</b><span>${escapeHTML(fact)}</span></li>`).join('')}</ul>` : '';
  const callout = chapter.callout ? `<blockquote class="callout">${escapeHTML(chapter.callout)}</blockquote>` : '';
  const references = chapter.references ? renderReferences(chapter.references) : '';
  viewerContent.innerHTML = `<p class="slide-kicker">${chapter.number} — ${escapeHTML(chapter.category)}</p><h2 class="slide-title" id="slideTitle">${escapeHTML(chapter.title)}</h2><p class="slide-intro" id="slideIntro">${escapeHTML(chapter.intro)}</p><div class="slide-layout"><figure class="slide-visual"><img src="${escapeHTML(chapter.image)}" alt="${escapeHTML(chapter.alt)}" decoding="async"><figcaption>IMAGE STUDY / ${escapeHTML(chapter.category)}</figcaption></figure><div class="slide-copy">${stats}${paragraphs}${callout}${facts}${references}<p class="source-note">SOURCE / ${escapeHTML(chapter.source)}</p></div></div>`;
  viewerContent.scrollTop = 0;
  ui.counter.textContent = `${pad(index + 1)} / ${pad(chapters.length)}`;
  ui.progress.style.width = `${((index + 1) / chapters.length) * 100}%`;
  ui.category.textContent = chapter.category;
  ui.previous.disabled = index === 0;
  ui.next.disabled = index === chapters.length - 1;
}
function setBodyLocked(locked) {
  if (locked) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.classList.add('is-locked');
  } else {
    document.body.classList.remove('is-locked');
    document.body.style.overflow = previousBodyOverflow;
  }
}

function openChapter(index) {
  activeIndex = Math.max(0, Math.min(chapters.length - 1, index));
  lastFocusedElement = document.activeElement;
  activeDialog = presentation;
  renderChapter(activeIndex);
  presentation.classList.add('is-open');
  presentation.setAttribute('aria-hidden', 'false');
  setBodyLocked(true);
  ui.close.focus();
}

function closeChapter() {
  if (!presentation.classList.contains('is-open')) return;
  presentation.classList.remove('is-open');
  presentation.setAttribute('aria-hidden', 'true');
  setBodyLocked(false);
  activeDialog = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
}

function moveChapter(direction) {
  const nextIndex = activeIndex + direction;
  if (nextIndex < 0 || nextIndex >= chapters.length) return;
  activeIndex = nextIndex;
  renderChapter(activeIndex);
}

function openAbout() {
  lastFocusedElement = document.activeElement;
  activeDialog = aboutOverlay;
  aboutOverlay.classList.add('is-open');
  aboutOverlay.setAttribute('aria-hidden', 'false');
  setBodyLocked(true);
  ui.closeAbout.focus();
}

function closeAbout() {
  if (!aboutOverlay.classList.contains('is-open')) return;
  aboutOverlay.classList.remove('is-open');
  aboutOverlay.setAttribute('aria-hidden', 'true');
  setBodyLocked(false);
  activeDialog = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
}

function trapDialogFocus(event) {
  if (event.key !== 'Tab' || !activeDialog) return;
  const focusable = [...activeDialog.querySelectorAll('button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])')]
    .filter((element) => element.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

ui.close.addEventListener('click', closeChapter);
ui.previous.addEventListener('click', () => moveChapter(-1));
ui.next.addEventListener('click', () => moveChapter(1));
ui.about.addEventListener('click', openAbout);
ui.closeAbout.addEventListener('click', closeAbout);
document.getElementById('viewerHome').addEventListener('click', (event) => {
  event.preventDefault();
  closeChapter();
});
presentation.addEventListener('click', (event) => {
  if (event.target === presentation) closeChapter();
});
aboutOverlay.addEventListener('click', (event) => {
  if (event.target === aboutOverlay) closeAbout();
});
document.addEventListener('keydown', (event) => {
  if (activeDialog === presentation) {
    if (event.key === 'Escape') closeChapter();
    if (event.key === 'ArrowRight') moveChapter(1);
    if (event.key === 'ArrowLeft') moveChapter(-1);
  } else if (activeDialog === aboutOverlay && event.key === 'Escape') {
    closeAbout();
  }
  trapDialogFocus(event);
});

renderCards();
