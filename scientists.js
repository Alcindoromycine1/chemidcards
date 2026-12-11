const SCIENTISTS = {
  meitner: {
    id: "meitner",
    name: "Lise Meitner",
    initials: "LM",
    color: "#2ecc71",
    cover: "linear-gradient(135deg, #11998e, #38ef7d)",
    image: "meitner.jpg",
    field: "Nuclear Science",
    dates: `Born: November 7, 1878 | Died: October 27, 1968`,
    bio: `Born in Vienna, Austria Hungary, as the third of eight children in a Jewish family, Meitner studied under Ludwig Boltzmann and Max Planck and became the second woman to earn a physics doctorate from the University of Vienna in 1906 and the first woman to hold a full physics professorship in Germany at the University of Berlin in 1926. Because of Nazi persecution, she was smuggled out of Germany via the Netherlands to Sweden in 1938, later refused to work on the Manhattan Project ("I will have nothing to do with a bomb"), and earned major honours including the Max Planck Medal and the Enrico Fermi Award in 1966, with Element 109 (Meitnerium) named in her honour. Known for quiet perseverance and integrity in the face of prejudice, her gravestone carries the inscription: "Lise Meitner: a physicist who never lost her humanity."`,
    posts: [
      {
        sortYear: 1878,
        date: "November 7, 1878",
        action: "shared a Life Event",
        isBirthdayCard: true,
        birthdayHeadline: "Lise Meitner was born on November 7, 1878",
        birthdaySubtext: "Vienna, Austria Hungary 🎂🎉",
        hashtags: "#LifeEvent #Vienna #FuturePhysicist #WomenInSTEM",
        likes: 88
      },
      {
        sortYear: 1892,
        date: "July 1892",
        action: "updated her status",
        content: `Finished secondary school in Vienna today! 📚 Growing up in a lively house with seven siblings, my parents always pushed all of us to value education. Austrian universities don't admit women yet, so I'm studying privately with tutors until the rules change! ✏️🔬`,
        hashtags: "#NeverGiveUp #GirlsInScience #Vienna #PhysicsJourney",
        likes: 46,
        peerComments: [
          { authorId: "franklin", text: "Nothing stops a determined mind! Keep pushing forward!" }
        ]
      },
      {
        sortYear: 1901,
        date: "October 1901",
        action: "checked in at University of Vienna",
        content: `Passed the entrance exam and officially enrolled at the University of Vienna! 🏛️✨ Sitting in Ludwig Boltzmann's theoretical physics lectures makes every equation feel like a grand adventure.`,
        hashtags: "#UniversityOfVienna #TheoreticalPhysics #Boltzmann #Milestone",
        likes: 61
      },
      {
        sortYear: 1906,
        date: "February 1, 1906",
        action: "shared a milestone",
        content: `Officially earned my PhD in physics at the University of Vienna today! 🎓✨\nNext stop: Berlin to attend Max Planck's lectures.`,
        hashtags: "#PhDone #DoctorOfPhysics #WomenInScience #BerlinBound",
        likes: 53,
        peerComments: [
          { authorId: "brooks", text: "Huge congrats Lise! Paving the way for women in physics!" }
        ]
      },
      {
        sortYear: 1906.5,
        date: "June 1906",
        action: "published a paper",
        attachmentLabel: "📄 First Publication (Not her most famous paper)",
        content: `First paper is officially out! 📝\n<strong>Title:</strong> "Wärmeleitung in inhomogenen Körpern" (Heat Conduction in Inhomogeneous Bodies)\n<strong>Date:</strong> June 1906 • <strong>Coauthors:</strong> Solo author`,
        hashtags: "#FirstPublication #Thermodynamics #PhysicsResearch #Published",
        likes: 41
      },
      {
        sortYear: 1939,
        date: "February 11, 1939",
        action: "published a breakthrough in Nature",
        attachmentLabel: "🏆 Most Famous Publication & Nuclear Structure Breakthrough",
        content: `Otto Frisch and I just figured it out: bombarding uranium with neutrons splits the nucleus in two! ⚛️💥 We're calling it <strong>nuclear fission</strong>.\n\n<strong>Famous Paper:</strong> "Disintegration of Uranium by Neutrons: A New Type of Nuclear Reaction" (February 11, 1939), with Otto Robert Frisch`,
        hashtags: "#NuclearFission #NuclearPhysics #Uranium #NaturePaper #Breakthrough",
        likes: 94,
        peerComments: [
          { authorId: "wu", text: "Using the liquid drop model to explain the energy release is brilliant!" }
        ]
      },
      {
        sortYear: 1943,
        date: "March 1943",
        action: "updated her status",
        content: `Just turned down an offer to join the Manhattan Project in Los Alamos. 🕊️\n"I will have nothing to do with a bomb."`,
        hashtags: "#ScienceForPeace #EthicsInScience #Integrity",
        likes: 118
      },
      {
        sortYear: 1966,
        date: "September 23, 1966",
        action: "shared an achievement",
        content: `Honoured to receive the Enrico Fermi Award alongside Otto Hahn and Fritz Strassmann today! 🏅⚛️`,
        hashtags: "#EnricoFermiAward #NuclearChemistry #HistoryOfScience",
        likes: 89
      }
    ]
  },

  wu: {
    id: "wu",
    name: "Chien Shiung Wu",
    initials: "CW",
    color: "#e67e22",
    cover: "linear-gradient(135deg, #f12711, #f5af19)",
    image: "wu.jpg",
    field: "Nuclear and Particle Science",
    dates: `Born: May 31, 1912 | Died: February 16, 1997`,
    bio: `Born near Shanghai in Jiangsu, China, to parents who championed education for girls, Wu studied at National Central University before moving to the U.S. in 1936 to earn her Ph.D. at UC Berkeley in 1940 and marry fellow physicist Luke Yuan in 1942. She went on to work on the Manhattan Project at Columbia University (including gaseous diffusion for uranium isotope separation and diagnosing xenon 135 poisoning in the Hanford B Reactor), became the first female president of the American Physical Society in 1975, and received the Comstock Prize (1964), National Medal of Science (1975), and Wolf Prize in Physics (1978), even though Tsung Dao Lee and Chen Ning Yang won the 1957 Nobel Prize in Physics without her. Determined, outspoken on women in science and human rights, and known as the "First Lady of Physics," she later urged against building nuclear weapons and was honoured with a U.S. Postal Service stamp in 2021.`,
    posts: [
      {
        sortYear: 1912,
        date: "May 31, 1912",
        action: "shared a Life Event",
        isBirthdayCard: true,
        birthdayHeadline: "Chien Shiung Wu was born on May 31, 1912",
        birthdaySubtext: "Liuhe, Taicang, Jiangsu, China 🎂🎉",
        hashtags: "#LifeEvent #Jiangsu #FirstLadyOfPhysics #WomenInSTEM",
        likes: 82
      },
      {
        sortYear: 1923,
        date: "September 1923",
        action: "updated her status",
        content: `Heading off to boarding school in Suzhou! 🎒📖 My father founded our local girls' school in Liuhe and always reminds me to ignore obstacles and walk straight ahead.`,
        hashtags: "#GirlsEducation #Suzhou #KeepMovingForward #StudentLife",
        likes: 54
      },
      {
        sortYear: 1936,
        date: "August 1936",
        action: "shared a Life Event",
        content: `Graduated from National Central University in Nanjing and boarded a ship across the Pacific to California for grad school! 🚢🌊 Ready to dive into nuclear physics at UC Berkeley.`,
        hashtags: "#GradSchool #UCBerkeley #NuclearPhysics #NewBeginnings",
        likes: 67,
        peerComments: [
          { authorId: "mayer", text: "Welcome to California! You are going to love the physics lab at Berkeley!" }
        ]
      },
      {
        sortYear: 1940,
        date: "June 1940",
        action: "shared a milestone",
        content: `From Jiangsu to UC Berkeley, I officially finished my PhD in physics! 🎓🔬`,
        hashtags: "#PhDCompleted #BerkeleyPhysics #ExperimentalPhysicist",
        likes: 49
      },
      {
        sortYear: 1941,
        date: "March 15, 1941",
        action: "published a paper",
        attachmentLabel: "📄 First Publication (Not her most famous paper)",
        content: `My first solo paper just dropped in Physical Review! 📄\n<strong>Title:</strong> "The Continuous X Rays Excited by the Beta Particles of ³²P"\n<strong>Date:</strong> March 15, 1941 • <strong>Coauthors:</strong> Solo author`,
        hashtags: "#FirstPublication #PhysicalReview #BetaDecay #XRays",
        likes: 38
      },
      {
        sortYear: 1944,
        date: "September 1944",
        action: "checked in at Columbia University",
        content: `Found the culprit shutting down the Hanford B Reactor: xenon 135 neutron poisoning! 🧪✅ Back to refining our radiation detectors.`,
        hashtags: "#ColumbiaUniversity #NuclearEngineering #ProblemSolved #LabLife",
        likes: 64
      },
      {
        sortYear: 1957,
        date: "February 15, 1957",
        action: "published a breakthrough in Physical Review",
        attachmentLabel: "🏆 Most Famous Publication & Particle Physics Breakthrough",
        content: `Nature isn't symmetric after all! 🪞❌ Our supercooled cobalt 60 experiment just proved <strong>parity conservation is violated</strong> in weak beta decay.\n\n<strong>Famous Paper:</strong> "Experimental Test of Parity Conservation in Beta Decay" (February 15, 1957), with E. Ambler, R. W. Hayward, D. D. Hoppes, and R. P. Hudson`,
        hashtags: "#ParityViolation #WuExperiment #ParticlePhysics #Cobalt60 #WeakForce",
        likes: 97,
        peerComments: [
          { authorId: "mayer", text: "What a clean, decisive experiment, rewriting particle physics overnight!" }
        ]
      },
      {
        sortYear: 1975,
        date: "October 18, 1975",
        action: "shared an achievement",
        content: `Honoured to serve as the first female President of the American Physical Society and receive the National Medal of Science this year! 🏅✨`,
        hashtags: "#NationalMedalOfScience #APS #FirstLadyOfPhysics #WomenInSTEM",
        likes: 85
      }
    ]
  },

  franklin: {
    id: "franklin",
    name: "Rosalind Franklin",
    initials: "RF",
    color: "#9b59b6",
    cover: "linear-gradient(135deg, #8e2de2, #4a00e0)",
    image: "franklin.jpg",
    field: "Molecular Structure",
    dates: `Born: July 25, 1920 | Died: April 16, 1958`,
    bio: `Born in London into an Anglo Jewish family devoted to learning and social service, Franklin was academically sharp from childhood, attended St. Paul's Girls' School and Newnham College, Cambridge, and served as an air raid warden during World War II. She mastered X ray crystallography in Paris and at King's College London and Birkbeck College, where she also investigated carbon and graphite and virus structures including tobacco mosaic virus and poliovirus while navigating steep gender and lab barriers. Passionate about intellectual debate, mountaineering, cooking, and travel, she died of ovarian cancer in 1958 at age 37, four years before Watson, Crick, and Wilkins shared the 1962 Nobel Prize.`,
    posts: [
      {
        sortYear: 1920,
        date: "July 25, 1920",
        action: "shared a Life Event",
        isBirthdayCard: true,
        birthdayHeadline: "Rosalind Franklin was born on July 25, 1920",
        birthdaySubtext: "Notting Hill, London, England 🎂🎉",
        hashtags: "#LifeEvent #London #PhysicalChemist #WomenInScience",
        likes: 95
      },
      {
        sortYear: 1935,
        date: "May 1935",
        action: "updated her status",
        content: `Spending all my time in the chemistry and physics labs at St. Paul's Girls' School in London! 🧪📐 Math and science make way more sense than anything else.`,
        hashtags: "#ChemistryLab #FutureScientist #London #GirlsInSTEM",
        likes: 48
      },
      {
        sortYear: 1938,
        date: "October 1938",
        action: "checked in at Newnham College, Cambridge",
        content: `Moved into Newnham College at Cambridge to study physical chemistry! 🎓📚 Also volunteered as a London air raid warden when I'm home during the war.`,
        hashtags: "#CambridgeUniversity #NewnhamCollege #PhysicalChemistry",
        likes: 63,
        peerComments: [
          { authorId: "brooks", text: "Cambridge labs are unforgettable! Best of luck with your chemistry studies!" }
        ]
      },
      {
        sortYear: 1945,
        date: "July 1945",
        action: "shared a milestone",
        content: `Finished my Cambridge PhD on the microstructures of coal and carbon, and glad the London air raid warden shifts are finally behind us! 🎓🇬🇧`,
        hashtags: "#CambridgePhD #CarbonChemistry #Milestone #ScienceWins",
        likes: 55
      },
      {
        sortYear: 1946,
        date: "1946",
        action: "published a paper",
        attachmentLabel: "📄 First Publication (Not her most famous paper)",
        content: `First paper published in Transactions of the Faraday Society! 📄\n<strong>Title:</strong> "Thermal Expansion of Coals and Carbonised Coals"\n<strong>Date:</strong> 1946 • <strong>Coauthors:</strong> Donald Hugh Bangham`,
        hashtags: "#FirstPublication #FaradaySociety #CoalResearch #PhysicalChemistry",
        likes: 44
      },
      {
        sortYear: 1953,
        date: "April 25, 1953",
        action: "published a breakthrough in Nature",
        attachmentLabel: "🏆 Most Famous Publication & Molecular Structure Breakthrough",
        content: `After 100 hours of X ray exposure, "Photo 51" came out crystal clear: DNA is a double helix with the phosphate backbone on the outside! 🧬📸\n\n<strong>Famous Paper:</strong> "Molecular Configuration in Sodium Thymonucleate" (April 25, 1953), with Raymond Gosling`,
        hashtags: "#Photo51 #DNAStructure #DoubleHelix #XRayCrystallography #NaturePaper",
        likes: 112,
        peerComments: [
          { authorId: "bose", text: "The symmetry in that X ray diffraction pattern is pure art!" }
        ]
      },
      {
        sortYear: 1955,
        date: "June 1955",
        action: "checked in at Birkbeck College",
        content: `Loving the new lab at Birkbeck! Mapping the 3D RNA and protein structure of the Tobacco Mosaic Virus, and planning an Alps hiking trip next month. 🏔️🔬`,
        hashtags: "#BirkbeckCollege #Virology #MolecularBiology #AlpsHiking",
        likes: 76
      }
    ]
  },

  bose: {
    id: "bose",
    name: "Satyendra Nath Bose",
    initials: "SB",
    color: "#e74c3c",
    cover: "linear-gradient(135deg, #eb3349, #f45c43)",
    image: "bose.jpg",
    field: "Quantum Mechanical Model",
    dates: `Born: January 1, 1894 | Died: February 4, 1974`,
    bio: `Born in Calcutta (now Kolkata), India, as the eldest of seven children and only son of Surendranath Bose, he stood first in his B.Sc. and M.Sc. mathematics exams at the University of Calcutta and taught himself German to read cutting edge physics texts without earning a Ph.D. After his 1924 light quanta paper was rejected by a journal, he sent it directly to Einstein, launching Bose Einstein statistics and the particle class named bosons by Paul Dirac. Warm, unassuming, and famously fond of teaching and chatting with friends over chai, he explored wide ranging topics from chemistry and geology to Bengali literature, became a Fellow of the Royal Society in 1958 and received India's Padma Vibhushan in 1954, and never won a Nobel Prize despite nominations.`,
    posts: [
      {
        sortYear: 1894,
        date: "January 1, 1894",
        action: "shared a Life Event",
        isBirthdayCard: true,
        birthdayHeadline: "Satyendra Nath Bose was born on January 1, 1894",
        birthdaySubtext: "Calcutta (Kolkata), India 🎂🎉",
        hashtags: "#LifeEvent #Kolkata #QuantumPhysics #Bosons",
        likes: 79
      },
      {
        sortYear: 1909,
        date: "June 1909",
        action: "updated his status",
        content: `My father used to write arithmetic problems on our courtyard floor before leaving for work at the railway! 🧮✨ Just graduated from Hindu School in Calcutta and joining Presidency College next.`,
        hashtags: "#MathLover #HinduSchool #Calcutta #ChildhoodMemories",
        likes: 52
      },
      {
        sortYear: 1913,
        date: "July 1913",
        action: "checked in at Presidency College, Calcutta",
        content: `Ranked 1st in my B.Sc. mathematics exams today, right ahead of my classmate Meghnad Saha! 📐🎓 Studying under Jagadish Chandra Bose and Prafulla Chandra Ray is pure inspiration.`,
        hashtags: "#PresidencyCollege #FirstPlace #Mathematics #IndianScience",
        likes: 59
      },
      {
        sortYear: 1915,
        date: "August 1915",
        action: "shared a milestone",
        content: `Ranked 1st in M.Sc. Mixed Mathematics at Calcutta University! 📚 Now brushing up on my German so I can read Planck and Einstein in the original.`,
        hashtags: "#CalcuttaUniversity #AppliedMath #SelfTaught #Milestone",
        likes: 47
      },
      {
        sortYear: 1918,
        date: "April 1918",
        action: "published a paper",
        attachmentLabel: "📄 First Publication (Not his most famous paper)",
        content: `My first research paper with Meghnad Saha is out in Philosophical Magazine! 📄\n<strong>Title:</strong> "On the Influence of the Finite Volume of Molecules on the Equation of State"\n<strong>Date:</strong> April 1918 • <strong>Coauthors:</strong> Meghnad Saha`,
        hashtags: "#FirstPublication #EquationOfState #StatisticalMechanics #CoAuthors",
        likes: 39
      },
      {
        sortYear: 1924,
        date: "July 2, 1924",
        action: "published a breakthrough in Zeitschrift für Physik",
        attachmentLabel: "🏆 Most Famous Publication & Quantum Model Breakthrough",
        content: `A British journal rejected my paper, so I mailed it straight to Albert Einstein; he translated it into German and got it published! ✉️⚛️ Treating photons as indistinguishable particles derives Planck's law cleanly (hello, Bose Einstein statistics & bosons!).\n\n<strong>Famous Paper:</strong> "Planck's Law and the Hypothesis of Light Quanta" (July 2, 1924), Solo author`,
        hashtags: "#BoseEinsteinStatistics #Bosons #Photons #QuantumMechanics #Einstein",
        likes: 98,
        peerComments: [
          { authorId: "mayer", text: "Half the particles in the universe obey your statistics!" }
        ]
      },
      {
        sortYear: 1958,
        date: "March 20, 1958",
        action: "shared an achievement",
        content: `Honoured to be elected a Fellow of the Royal Society! ☕🎻 Celebrating with friends over chai and a little esraj music in Kolkata.`,
        hashtags: "#RoyalSociety #ChaiAndPhysics #Kolkata #Esraj",
        likes: 69
      }
    ]
  },

  mayer: {
    id: "mayer",
    name: "Maria Goeppert Mayer",
    initials: "MM",
    color: "#1abc9c",
    cover: "linear-gradient(135deg, #00b09b, #96c93d)",
    image: "mayer.jpg",
    field: "Atomic and Nuclear Structure",
    dates: `Born: June 28, 1906 | Died: February 20, 1972`,
    bio: `Born in Kattowitz, Germany (now Katowice, Poland), and raised in Göttingen as a seventh generation academic in her family, she switched from mathematics to physics after attending Max Born's seminar and married physical chemist Joseph E. Mayer in 1930. Because of anti nepotism rules and gender barriers in academia, she worked for years in unpaid or part time roles even while contributing to Manhattan Project isotope work and developing the nuclear shell model "magic numbers" before becoming a full professor at UC San Diego in 1960. She shared half of the 1963 Nobel Prize in Physics with J. Hans D. Jensen, becoming the second woman to win the Physics Nobel Prize after Marie Curie.`,
    posts: [
      {
        sortYear: 1906,
        date: "June 28, 1906",
        action: "shared a Life Event",
        isBirthdayCard: true,
        birthdayHeadline: "Maria Goeppert Mayer was born on June 28, 1906",
        birthdaySubtext: "Kattowitz, Germany (Katowice, Poland) 🎂🎉",
        hashtags: "#LifeEvent #TheoreticalPhysics #NobelLaureate #WomenInSTEM",
        likes: 84
      },
      {
        sortYear: 1924,
        date: "April 1924",
        action: "checked in at University of Göttingen",
        content: `Passed my university entrance exam and started studying mathematics in Göttingen! 📐🏛️ Growing up surrounded by professors, my father always told me: "Never become just a woman when you grow up."`,
        hashtags: "#UniversityOfGottingen #Mathematics #AimHigh #StudentLife",
        likes: 58
      },
      {
        sortYear: 1927,
        date: "November 1927",
        action: "updated her status",
        content: `Just attended Max Born's quantum mechanics seminar and officially switched my major from math to physics! ⚛️✨ Quantum theory is brand new and completely fascinating.`,
        hashtags: "#QuantumMechanics #MaxBorn #PhysicsMajor #Gottingen",
        likes: 65,
        peerComments: [
          { authorId: "bose", text: "Quantum mechanics has a way of pulling in the best mathematicians!" }
        ]
      },
      {
        sortYear: 1930,
        date: "January 18, 1930",
        action: "shared a milestone",
        content: `Defended my physics PhD in Göttingen under Max Born, married Joe Mayer, and we're off to America! 🎓🚢`,
        hashtags: "#PhDGrad #NewChapter #PhysicsCouple #Milestone",
        likes: 51
      },
      {
        sortYear: 1931,
        date: "May 1931",
        action: "published a paper",
        attachmentLabel: "📄 First Publication (Not her most famous paper)",
        content: `My doctoral thesis on two photon quantum jumps is officially published! 📄✨\n<strong>Title:</strong> "Über Elementarakte mit zwei Quantensprüngen"\n<strong>Date:</strong> May 1931 • <strong>Coauthors:</strong> Solo author`,
        hashtags: "#FirstPublication #TwoPhotonAbsorption #QuantumPhysics #DoctoralThesis",
        likes: 42
      },
      {
        sortYear: 1949,
        date: "June 15, 1949",
        action: "published a breakthrough in Physical Review",
        attachmentLabel: "🏆 Most Famous Publication & Nuclear Structure Breakthrough",
        content: `Cracked the "magic numbers" (2, 8, 20, 28, 50, 82, 126)! ⚛️ Protons and neutrons sit in concentric nuclear shells with spin orbit coupling, explaining why certain nuclei are extra stable.\n\n<strong>Famous Paper:</strong> "On Closed Shells in Nuclei. II" (June 15, 1949), Solo author`,
        hashtags: "#NuclearShellModel #MagicNumbers #AtomicNucleus #SpinOrbitCoupling",
        likes: 92,
        peerComments: [
          { authorId: "meitner", text: "This explains nuclear stability so clearly; brilliant work, Maria!" }
        ]
      },
      {
        sortYear: 1963,
        date: "December 10, 1963",
        action: "shared an achievement",
        content: `After 30 years of unpaid "volunteer" physics research, I just received the 1963 Nobel Prize in Physics in Stockholm! 🏆🇸🇪`,
        hashtags: "#NobelPrize #PhysicsNobel #PersistencePaysOff #WomenInScience",
        likes: 124
      }
    ]
  },

  brooks: {
    id: "brooks",
    name: "Harriet Brooks",
    initials: "HB",
    color: "#34495e",
    cover: "linear-gradient(135deg, #2c3e50, #4ca1af)",
    image: "brooks.jpg",
    field: "Nuclear Science",
    dates: `Born: July 2, 1876 | Died: April 17, 1933`,
    bio: `Born in Exeter, Ontario, as the third of nine children in a travelling salesman's family, Brooks won scholarships to McGill University and became the first woman to earn a master's degree from McGill in 1901 as Ernest Rutherford's graduate student. She conducted groundbreaking radioactivity research, worked with J. J. Thomson and Marie Curie, and famously pushed back in 1906 when Barnard College demanded her resignation upon her engagement, arguing a woman had the right to practice her profession after marriage. She married Frank Pitcher in 1907, stepped back from academic research, was honoured as a Canadian National Historic Person in 2005 and inducted into the Canadian Science and Engineering Hall of Fame in 2002, and died in 1933.`,
    posts: [
      {
        sortYear: 1876,
        date: "July 2, 1876",
        action: "shared a Life Event",
        isBirthdayCard: true,
        birthdayHeadline: "Harriet Brooks was born on July 2, 1876",
        birthdaySubtext: "Exeter, Ontario, Canada 🎂🎉",
        hashtags: "#LifeEvent #ExeterOntario #CanadianScience #WomenInSTEM",
        likes: 76
      },
      {
        sortYear: 1894,
        date: "September 1894",
        action: "checked in at McGill University, Montreal",
        content: `Growing up in a family of nine kids across Ontario and Quebec, winning scholarships to enter McGill University feels like a dream come true! 🍁🎓 Ready to tackle math and natural philosophy.`,
        hashtags: "#McGillUniversity #Montreal #ScholarshipWinner #CanadianSTEM",
        likes: 50
      },
      {
        sortYear: 1898,
        date: "May 1898",
        action: "shared a milestone",
        content: `Graduated with honours in mathematics and natural philosophy from McGill, and Ernest Rutherford just accepted me as his very first graduate student in Canada! ⚛️🇨🇦`,
        hashtags: "#McGillGrad #ErnestRutherford #NuclearPhysics #Milestone",
        likes: 62,
        peerComments: [
          { authorId: "meitner", text: "What an exciting lab to start your research career in!" }
        ]
      },
      {
        sortYear: 1901,
        date: "May 1901",
        action: "published a paper",
        attachmentLabel: "📄 First Publication (Not her most famous paper)",
        content: `Just became the first woman to earn a Master's degree at McGill, and published my first paper! 🎓📄\n<strong>Title:</strong> "Damping of the Oscillations in the Discharge of a Leyden Jar"\n<strong>Date:</strong> May 1901 • <strong>Coauthors:</strong> Solo author`,
        hashtags: "#FirstPublication #FirstFemaleMasters #McGillHistory #Electromagnetism",
        likes: 46
      },
      {
        sortYear: 1901.5,
        date: "May 1901",
        action: "published a breakthrough with Ernest Rutherford",
        attachmentLabel: "🏆 Most Famous Publication & Nuclear Science Breakthrough",
        content: `Ernest Rutherford and I proved that radium's "emanation" is actually a brand new heavy radioactive gas (radon): one element really can transmute into another! ☢️⚛️ (Plus I noticed radioactive atomic recoil in the lab!)\n\n<strong>Famous Paper:</strong> "The New Gas from Radium" (May 1901), with Ernest Rutherford`,
        hashtags: "#RadonDiscovery #Radioactivity #AtomicRecoil #NuclearTransmutation #Rutherford",
        likes: 84,
        peerComments: [
          { authorId: "meitner", text: "We used your radioactive recoil discovery in Berlin to isolate new isotopes!" }
        ]
      },
      {
        sortYear: 1906,
        date: "July 18, 1906",
        action: "updated her status",
        content: `Barnard College asked me to resign just because I got engaged. 🙅‍♀️🔬 A woman has every right to practice her profession and cannot be condemned to abandon it merely because she marries!`,
        hashtags: "#WomenInScience #EqualRights #StandYourGround #BarnardCollege",
        likes: 96
      }
    ]
  }
};

// Helper to render the right-hand Contacts sidebar
function renderContactsSidebar(activeId = null) {
  const container = document.getElementById("contactsSidebar");
  if (!container) return;

  container.innerHTML = `<div class="sidebar-title">Contacts (6 Scientists)</div>` +
    Object.values(SCIENTISTS).map(s => `
      <a href="profile.html?id=${s.id}" class="sidebar-item ${s.id === activeId ? 'active-link' : ''}">
        <div class="avatar" style="background:${s.color};">${s.initials}</div>
        <span>${s.name}</span>
      </a>
    `).join("");
}

// Shared Facebook Post Card Renderer (Used by News Feed, Profile Pages & Groups)
function buildPostHTML(scientist, post, postIndex = 0) {
  const uniquePostId = `${scientist.id}-${postIndex}`;

  const commentsList = [
    ...(post.peerComments || []),
    ...getSavedComments(uniquePostId)
  ];

  const commentsHTML = commentsList.map(c => {
    const commenter = SCIENTISTS[c.authorId];
    if (!commenter) return "";

    return `
      <div style="display:flex; gap:8px; align-items:flex-start; margin-top:8px;">
        <a href="profile.html?id=${commenter.id}"
           class="avatar"
           style="width:28px;height:28px;font-size:11px;background:${commenter.color};">
          ${commenter.initials}
        </a>

        <div style="background:var(--bg);padding:8px 12px;border-radius:16px;font-size:13.5px;line-height:1.4;">
          <a href="profile.html?id=${commenter.id}"
             style="font-weight:700;font-size:12.5px;display:block;">
            ${commenter.name}
          </a>
          <span>${escapeHTML(c.text)}</span>
        </div>
      </div>
    `;
  }).join("");

  const hashtagsHTML = post.hashtags
    ? `<div style="margin-top:10px; color:var(--primary); font-weight:600; font-size:13.5px;">${post.hashtags}</div>`
    : "";

  // Render Facebook Life Event Birthday Card if isBirthdayCard is true
  let postBodyHTML = "";
  if (post.isBirthdayCard) {
    postBodyHTML = `
      <div style="border:1px solid #e4e6eb; border-radius:10px; overflow:hidden; text-align:center; background:linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%); padding:24px 16px;">
        <div style="font-size:12px; font-weight:700; letter-spacing:0.8px; text-transform:uppercase; color:var(--primary); margin-bottom:12px;">
          🎂 Life Event • Born
        </div>
        <img src="${scientist.image}"
             alt="${scientist.name}"
             style="width:116px; height:116px; border-radius:50%; object-fit:cover; border:4px solid white; box-shadow:0 3px 10px rgba(0,0,0,0.15); margin:0 auto 12px; display:block;"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div style="width:116px; height:116px; border-radius:50%; background:${scientist.color}; color:white; font-size:36px; font-weight:700; border:4px solid white; box-shadow:0 3px 10px rgba(0,0,0,0.15); margin:0 auto 12px; display:none; align-items:center; justify-content:center;">
          ${scientist.initials}
        </div>
        <div style="font-size:18px; font-weight:700; color:var(--text); margin-bottom:4px;">
          ${post.birthdayHeadline}
        </div>
        <div style="font-size:14px; color:var(--muted);">
          ${post.birthdaySubtext}
        </div>
      </div>
      ${hashtagsHTML}
    `;
  } else if (post.attachmentLabel) {
    postBodyHTML = `
      <div class="post-attachment" style="margin-top:0;">
        <div class="attachment-label">${post.attachmentLabel}</div>
        <div>${post.content}</div>
      </div>
      ${hashtagsHTML}
    `;
  } else {
    postBodyHTML = `${post.content}${hashtagsHTML}`;
  }

  return `
    <div class="card">

      <div class="post-header">
        <a href="profile.html?id=${scientist.id}">
          <img src="${scientist.image}"
               alt="${scientist.name}"
               class="avatar"
               style="background:${scientist.color};"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">

          <div class="avatar"
               style="background:${scientist.color};display:none;">
            ${scientist.initials}
          </div>
        </a>

        <div>
          <div class="post-author-line">
            <a href="profile.html?id=${scientist.id}" class="post-author">
              ${scientist.name}
            </a>
            <span class="post-action-tag">${post.action}</span>
          </div>

          <div class="post-meta">${post.date} • 🌐 Public</div>
        </div>
      </div>

      <div class="post-body">
        ${postBodyHTML}
      </div>

      <div class="post-stats">
        <span>👍 ❤️ ${post.likes}</span>
        <span id="count-${uniquePostId}" data-base="${(post.peerComments || []).length}">
          ${commentsList.length}
          ${commentsList.length === 1 ? "Comment" : "Comments"}
        </span>
      </div>

      <div class="post-actions">
        <button class="action-btn"
                onclick="this.classList.toggle('liked')">
          👍 Like
        </button>

        <button class="action-btn"
                onclick="document.getElementById('input-${uniquePostId}').focus()">
          💬 Comment
        </button>

        <a href="profile.html?id=${scientist.id}"
           class="action-btn"
           style="text-align:center;">
          👤 View Profile
        </a>
      </div>

      <div style="border-top:1px solid #e4e6eb;margin-top:6px;padding-top:6px;">

        <div id="comments-${uniquePostId}">
          ${commentsHTML}
        </div>

        <form onsubmit="submitNewComment(event,'${uniquePostId}')"
              style="display:flex;gap:8px;margin-top:10px;align-items:center;">

          <select id="speaker-${uniquePostId}"
                  style="background:var(--bg);border:none;border-radius:14px;padding:6px 10px;font-size:12px;font-weight:600;color:var(--text);">
            ${Object.values(SCIENTISTS).map(s =>
              `<option value="${s.id}">As ${s.name}</option>`
            ).join("")}
          </select>

          <input id="input-${uniquePostId}"
                 type="text"
                 placeholder="Write a comment as a scientist..."
                 style="flex:1;min-width:0;background:var(--bg);border:none;border-radius:16px;padding:8px 12px;font-size:13.5px;"
                 required>

          <button type="submit" class="action-btn">
            Post
          </button>
        </form>
      </div>

    </div>
  `;
}

// Safely display user-entered comment text
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Save and retrieve comments from browser storage
function getSavedComments(uniquePostId) {
  try {
    return JSON.parse(
      localStorage.getItem(`comments-${uniquePostId}`) || "[]"
    );
  } catch {
    return [];
  }
}

function submitNewComment(event, uniquePostId) {
  event.preventDefault();

  const input = document.getElementById(`input-${uniquePostId}`);
  const speakerSelect = document.getElementById(`speaker-${uniquePostId}`);

  const text = input.value.trim();
  if (!text) return;

  const commenter = SCIENTISTS[speakerSelect.value];
  if (!commenter) return;

  const comments = getSavedComments(uniquePostId);

  comments.push({
    authorId: commenter.id,
    text: text
  });

  try {
    localStorage.setItem(
      `comments-${uniquePostId}`,
      JSON.stringify(comments)
    );
  } catch (error) {
    alert("Unable to save this comment in your browser.");
    return;
  }

  const container = document.getElementById(`comments-${uniquePostId}`);

  const div = document.createElement("div");
  div.style.cssText =
    "display:flex;gap:8px;align-items:flex-start;margin-top:8px;";

  const avatar = document.createElement("a");
  avatar.href = `profile.html?id=${commenter.id}`;
  avatar.className = "avatar";
  avatar.style.cssText =
    `width:28px;height:28px;font-size:11px;background:${commenter.color};`;
  avatar.textContent = commenter.initials;

  const bubble = document.createElement("div");
  bubble.style.cssText =
    "background:var(--bg);padding:8px 12px;border-radius:16px;font-size:13.5px;line-height:1.4;";

  const name = document.createElement("a");
  name.href = `profile.html?id=${commenter.id}`;
  name.style.cssText =
    "font-weight:700;font-size:12.5px;display:block;";
  name.textContent = commenter.name;

  const message = document.createElement("span");
  message.textContent = text;

  bubble.append(name, message);
  div.append(avatar, bubble);
  container.appendChild(div);

  input.value = "";

  const count = document.getElementById(`count-${uniquePostId}`);
  const baseCount = parseInt(count.getAttribute("data-base") || "0", 10);
  const total = baseCount + comments.length;

  count.textContent =
    `${total} ${total === 1 ? "Comment" : "Comments"}`;
}