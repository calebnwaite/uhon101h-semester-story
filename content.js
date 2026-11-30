/*
 * ALL EDITABLE TEXT LIVES HERE.
 * Anything still saying "PASTE ..." is waiting for your text or photo info.
 * - Keep the quotes. If your text has a double quote ("), write \" instead.
 * - Paragraph break: write \n\n where the break goes.
 * - Text is shown exactly as written here.
 */
window.SITE_CONTENT = {
  pageTitle: "My First Semester — UHON 101H",

  hero: {
    title: "My First Semester",
    name: "Caleb Waite",
    subtitle: "UHON 101H · Fall 2026",
    scrollHint: "Scroll to begin",
    letters: "POWER"                                   // letters assembled in the hero (keep 5)
  },

  // Optional numbers in the hero. Real numbers only; value: null hides one.
  counters: [
    { label: "Weeks in the semester", value: null },
    { label: "Student orgs joined", value: null }
  ],

  // One entry per section, in page order. `text` = your reflection.
  // `visual` picks the animation beside the text (see each one below).
  sections: [
    {
      id: "purpose", number: 1, theme: "Purpose",
      question: "What is one goal you have for next semester? How do you plan to work toward this goal?",
      // Internship application counter: counts up to `applied`, with dots up to `goal`.
      visual: { type: "counter", applied: 3, goal: 10, appliedLabel: "applied so far", goalLabel: "goal for next semester", unit: "companies" },
      text: "One goal that I have for next semester is to land a summer internship. This semester, I applied to three different companies, and went through the interview process at one of them. I made it to the final round, but unfortunately didn’t land the internship. This was really frustrating, but next semester I’m going to do my best to lock in on job applications and try to make sure I can get some kind of internship. My goal is to apply to at least 10 different companies to maximize my chances of successfully landing an internship. I will also practice some more of the behavioral interview skills that I think caused me to fail at the final step last time. These steps should allow me to reach my goal and land an internship, which will help me develop my professional career, and learn more about what I like or don’t like in a job scenario."
    },
    {
      id: "ownership", number: 2, theme: "Ownership",
      question: "What is one challenge you faced this semester? How did you overcome it?",
      // Terminal-style "bug -> workaround" animation; one line per entry. kind: cmd | bad | fix | good
      visual: { type: "terminal", title: "computer-science-class", lines: [
        { kind: "cmd",  text: "git pull homework" },
        { kind: "bad",  text: "✗ can’t pull the proper homework" },
        { kind: "fix",  text: "↻ workaround: wait until Wednesday" },
        { kind: "fix",  text: "↻ workaround: go to TA hours" },
        { kind: "good", text: "✓ helped classmates with the workaround" }
      ] },
      text: "One challenge I faced this semester has been working around a lot of the Teachfront, GitHub, and bugs that come with our computer science class. Most of the difficult ones this semester have revolved around our ability to submit work, pull the proper stuff for the homework, and confirming due/release dates for all of the homework. This was super frustrating for myself and I think a lot of the other students in the class. The best workaround I found was to either wait until Wednesday to try to pull the homework, or just attend TA hours and come with questions to try and get some help. The hardest part about this challenge was that most of it was out of my hands, but the thing I’m most proud of is helping my classmates when I did find a workaround to the problems."
    },
    {
      id: "wellbeing", number: 3, theme: "Wellbeing",
      question: "What is the one most important lesson have you learned your first semester? How can you use that lesson in your future?",
      // Calendar animation: events drop into the month grid. kinds: class | due | final
      visual: { type: "calendar", monthLabel: "Semester schedule",
        legend: [ { kind: "class", label: "Class" }, { kind: "due", label: "Due date" }, { kind: "final", label: "Final" } ] },
      text: "The most important lesson I’ve learned from my first semester is to automate my entire schedule as soon as possible. For the first week, I didn’t have a great plan for keeping track of all of my classes and alarms. My solution in the second week was to use AI to turn course syllabi into a Google Calendar. This lets me keep track of all assignment due dates, my finals schedule, my daily schedule, and all of their locations on Google Maps. I strongly recommend this system to any incoming freshman. It prevents me from skipping class, allows me to know all of my due dates for the week at a glance, and helps keep me organized daily. In the future, I can use the time during welcome week to develop my Google Calendar system again. This will help me be able to hit the ground running in future years of college to keep my nice organized system up and running."
    },
    {
      id: "engagement", number: 4, theme: "Engagement",
      question: "What is one way have you gotten involved in opportunities on campus and what is one way you want to get involved in the future?",
      // Two styled badges (text only, no logos).
      visual: { type: "badges", badges: [
        { title: "Husker AI" },
        { title: "Raikes School Ambassador" }
      ] },
      text: "One way that I have gotten involved in opportunities on campus is Husker AI and being a Raikes School Ambassador. This has helped me become more connected with some of the things that I care about. For Husker AI, I’ve learned more about the developing landscape of AI, and all of the different stuff flying around in the news today. For being a Raikes School Ambassador, I’ve been able to get to know Theresa a little bit better, and I’ve gotten to learn a lot more about the upcoming cohorts, giving tours of Kauffman, and helping spread the word of the Raikes School into the younger classes. Both of these opportunities on campus have been fulfilling to me throughout the semester since they both allow me to interact with new people and learn more about things I’m passionate about."
    },
    {
      id: "relationships", number: 5, theme: "Relationships",
      question: "What is the one most important relationship have you developed this semester? How has it impacted your first semester?",
      visual: { type: "collage" },
      text: "The most important relationship I have developed this semester has been my friendship with my roommate, Jameson. He is from Colorado, so his transition to college was definitely a difficult time whether he showed it or not. Helping him find his place in Nebraska has been super fun, and we get along really well. As both roommates and best friends, our relationship has developed greatly over time. I’m super thankful to have him as a friend; we spend a ton of time together, and I couldn’t imagine my college experience without him."
    }
  ],

  // Husker Student POWER.
  power: {
    number: 6, id: "power", theme: "Husker Student POWER",
    question: "Which dimension of Husker Student POWER (Purpose, Ownership, Wellbeing, Engagement, Relationships) resonated the most with you? Why?",
    highlighted: "R",   // which letter glows: "P", "O", "W", "E" or "R"
    dimensions: [
      { letter: "P", name: "Purpose" },
      { letter: "O", name: "Ownership" },
      { letter: "W", name: "Wellbeing" },
      { letter: "E", name: "Engagement" },
      { letter: "R", name: "Relationships" }
    ],
    text: "I think that the Relationships section of Student POWER resonated the most with me because of how many new people I’ve met in college. The first example I have is my roommate, Jameson. Getting to know him has been one of the most valuable college relationships I’ve developed from a friend’s perspective. Another big piece of this was helping him get to know tons of new people here in Nebraska. Being from Lincoln, I think this helped both our relationship and his relationships outside of our own. I also have made relationships with my professors over the semester. Getting to know Dr. Polsly at Husker AI and talking to some of the TAs in computer science have proved to be valuable relationships to my education. I think that all of these relationships prove that relationship building has been the most important skill to my success as a freshman this year in college."
  },

  closing: {
    number: 7, id: "closing", theme: "Closing",
    heading: "Thank you",
    text: "PASTE CALEB'S TEXT HERE — closing thoughts",
    footer: "UHON 101H · Honors Peer Mentoring · University of Nebraska–Lincoln"
  },

  /*
   * PHOTOS for the Relationships collage.
   * Put image files in assets/photos/ and list them here.
   * Leave `file` empty ("") to show a "Photo placeholder" tile.
   * Recommended: JPG, about 1600px on the long side, under 500 KB each. width/height = pixel size (avoids layout shift).
   * alt = describe the photo for screen readers. caption = text under the polaroid.
   */
  photos: [
    { file: "photo-1.jpg", width: 1200, height: 1600, alt: "Challenge course at the Leadership Training Center", caption: "Challenge course" },
    { file: "photo-2.jpg", width: 1200, height: 1600, alt: "Friends at a Nebraska football game", caption: "Game day" },
    { file: "photo-3.jpg", width: 1200, height: 1600, alt: "Poker night in the lounge", caption: "Poker night" },
    { file: "photo-4.jpg", width: 1600, height: 1200, alt: "Birthday celebration with friends", caption: "Birthday celebration" },
    { file: "photo-5.jpg", width: 1200, height: 1600, alt: "Mirror selfie in matching striped overalls", caption: "Matching overalls" },
    { file: "photo-6.jpg", width: 1200, height: 1600, alt: "Hanging out in an open workspace", caption: "Hanging out" }
  ]
};
