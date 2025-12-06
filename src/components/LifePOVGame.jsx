import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Activity, Heart, Brain, Zap, Users } from 'lucide-react';

// --- CONFIGURATION ---
// Map specific events to specific images
const IMAGE_MAP = {
  0:  "/images/GameofLifeImage1.png",  // Move to NYC
  1:  "/images/GameofLifeImage2.png",  // Get job at record store
  2:  "/images/GameofLifeImage3.png",  // Second job: PR Agency
  3:  "/images/GameofLifeImage4.png",  // Get apartment
  4:  "/images/GameofLifeImage5.png",  // Decide to go to law school
  5:  "/images/GameofLifeImage6.png",  // Graduate college
  6:  "/images/GameofLifeImage7.png",  // Accepted to law school
  7:  "/images/GameofLifeImage8.png",  // Get engaged
  8:  "/images/GameofLifeImage9.png",  // Graduate law school
  9:  "/images/GameofLifeImage10.png", // Big law firm job
  10: "/images/GameofLifeImage11.png", // Move to CA - start company
  11: "/images/GameofLifeImage17.png", // GET MARRIED
  12: "/images/GameofLifeImage12.png", // Get car, get startup financing
  13: "/images/GameofLifeImage14.png", // Funder refuses Series A
  14: "/images/GameofLifeImage14.png", // Start consulting
  15: "/images/GameofLifeImage15.png", // Start new company while consulting
  16: "/images/GameofLifeImage18.png", // First child born
  17: "/images/GameofLifeImage16.png", // New startup gets funded
  18: "/images/GameofLifeImage16.png", // Raise Seed round - Founder salary
  19: "/images/GameofLifeImage19.png", // Second child born
  20: "/images/GameofLifeImage20.png", // STARTUP FAILS
  21: "/images/GameofLifeImage21.png", // Back to consulting
  22: "/images/GameofLifeImage22.png", // Job at BigCo
  23: "/images/GameofLifeImage21.png", // Startup #4 gets Seed, then Series A
  24: "/images/GameofLifeImage1.png",  // Inc 500 Fastest Growing
  25: "/images/GameofLifeImage12.png", // Move to San Diego
  26: "/images/GameofLifeImage13.png", // Fund partner's startup
  27: "/images/GameofLifeImage20.png", // GET DIVORCED
  28: "/images/GameofLifeImage20.png", // Spousal & child support added
  29: "RED_BACKGROUND",                // Mental health break - all red background
  30: "/images/GameofLifeImage14.png", // Start consulting again
  31: "/images/GameofLifeImage15.png", // Go all-in at new company
  32: "/images/GameofLifeImage16.png", // Get funding!
  33: "/images/GameofLifeImage20.png", // Partner loses private keys
  34: "/images/GameofLifeImage20.png", // No income. Mounting debt. Survival mode.
};

const LifePOVGame = () => {
  const [currentEvent, setCurrentEvent] = useState(0);
  
  // Background State
  const [activeBg, setActiveBg] = useState(IMAGE_MAP[0]);
  const [nextBg, setNextBg] = useState(IMAGE_MAP[0]);
  const [isFading, setIsFading] = useState(false);

  const [stats, setStats] = useState({
    age: 18,
    cash: 120,
    happiness: 10,
    physicalHealth: 10,
    stress: 0,
    social: 10,
    mentalHealth: 8,
    focus: 5,
    flow: 5,
    purpose: 5,
    debt: 0,
    creditScore: 720,
    monthlyExpenses: { rent: 0, childcare: 0, groceries: 200, utilities: 0, gas: 0, insurance: 0, support: 0 }
  });

  // Constant quick speed - set to 4x for fast constant simulation
  const CONSTANT_TIME_SCALE = 4;
  
  const [isPlaying, setIsPlaying] = useState(true); // Auto-start
  const [intensity, setIntensity] = useState(1);
  const [timeScale, setTimeScale] = useState(CONSTANT_TIME_SCALE);
  const scrollRef = useRef(null);
  
  // Hail Mary ending states
  const [showHailMary, setShowHailMary] = useState(false);
  const [hailMaryChoice, setHailMaryChoice] = useState(null);
  const [hailMaryOutcome, setHailMaryOutcome] = useState(null);
  const [hailMaryImage, setHailMaryImage] = useState(null);
  
  // Ending images mapping
  const ENDING_IMAGES = {
    consulting: "/images/GameofLifeConsultant.jpg",
    ventures: "/images/GameofLifeEntreprenuer.jpg",
    love: "/images/GameofLifeLove.jpg",
    family: "/images/GameofLifeFamily.jpg"
  };

  // UPDATED LIFE EVENTS: Adjusted ages as requested
  const lifeEvents = [
    { age: 18, text: "Move to NYC to make it in the music industry", changes: { cash: 120, happiness: 10, physicalHealth: 10, stress: 0, social: 10, mentalHealth: 8, flow: 5, purpose: 5, creditScore: 720, monthlyExpenses: { rent: 0, childcare: 0, groceries: 200, utilities: 0, gas: 0, insurance: 0, support: 0 } }, duration: 3000, intensity: 1.5, timeScale: 1 },
    { age: 19, text: "Get job at record store", changes: { cash: 450, happiness: 11, social: 12, flow: 6, monthlyExpenses: { rent: 0, childcare: 0, groceries: 250, utilities: 0, gas: 80, insurance: 50, support: 0 } }, duration: 2000, intensity: 1.2, timeScale: 1 },
    { age: 20, text: "Second job: PR Agency assistant", changes: { cash: 1200, happiness: 9, stress: 3, focus: 7, physicalHealth: 9, monthlyExpenses: { rent: 0, childcare: 0, groceries: 350, utilities: 0, gas: 120, insurance: 80, support: 0 } }, duration: 2000, intensity: 1.3, timeScale: 1.2 },
    { age: 20, text: "Finally get your own apartment", changes: { cash: 200, happiness: 13, mentalHealth: 10, purpose: 6, monthlyExpenses: { rent: 1400, childcare: 0, groceries: 400, utilities: 150, gas: 120, insurance: 100, support: 0 } }, duration: 2500, intensity: 1.8, timeScale: 0.6 },
    { age: 22, text: "Decide to go to law school - finish BA", changes: { debt: 25000, stress: 5, happiness: 12, purpose: 8, focus: 9, creditScore: 690, monthlyExpenses: { rent: 1550, childcare: 0, groceries: 450, utilities: 160, gas: 100, insurance: 110, support: 0 } }, duration: 2000, intensity: 1.6, timeScale: 1.4 },
    { age: 23, text: "Graduate college", changes: { happiness: 14, social: 13, mentalHealth: 9, monthlyExpenses: { rent: 1600, childcare: 0, groceries: 500, utilities: 170, gas: 110, insurance: 120, support: 0 } }, duration: 2000, intensity: 2, timeScale: 0.5 },
    { age: 24, text: "Accepted to law school", changes: { debt: 45000, happiness: 11, stress: 7, purpose: 9, creditScore: 670, monthlyExpenses: { rent: 1750, childcare: 0, groceries: 550, utilities: 180, gas: 120, insurance: 130, support: 0 } }, duration: 2500, intensity: 1.7, timeScale: 1.5 },
    { age: 25, text: "Get engaged", changes: { happiness: 16, social: 15, mentalHealth: 11, cash: 1800, creditScore: 710, monthlyExpenses: { rent: 2200, childcare: 0, groceries: 700, utilities: 220, gas: 180, insurance: 200, support: 0 } }, duration: 2000, intensity: 2.2, timeScale: 0.4 },
    { age: 26, text: "Graduate law school", changes: { debt: 120000, stress: 9, happiness: 13, purpose: 10, creditScore: 650, monthlyExpenses: { rent: 2400, childcare: 0, groceries: 750, utilities: 240, gas: 200, insurance: 220, support: 0 } }, duration: 2500, intensity: 2, timeScale: 1.3 },
    { age: 27, text: "Big law firm job", changes: { cash: 8500, happiness: 9, stress: 15, focus: 12, physicalHealth: 7, social: 8, debt: 110000, creditScore: 680, monthlyExpenses: { rent: 2800, childcare: 0, groceries: 850, utilities: 280, gas: 250, insurance: 350, support: 0 } }, duration: 3000, intensity: 2.5, timeScale: 1.8 },
    { age: 29, text: "Move to CA - start your own company", changes: { happiness: 14, flow: 9, stress: 12, cash: 9000, debt: 95000, creditScore: 700, monthlyExpenses: { rent: 3200, childcare: 0, groceries: 900, utilities: 320, gas: 300, insurance: 400, support: 0 } }, duration: 2500, intensity: 2.3, timeScale: 0.7 },
    
    { age: 30, text: "GET MARRIED", changes: { happiness: 17, social: 16, mentalHealth: 12, stress: 14, creditScore: 755, monthlyExpenses: { rent: 4200, childcare: 0, groceries: 1400, utilities: 480, gas: 520, insurance: 620, support: 0 } }, duration: 2500, intensity: 2.8, timeScale: 0.3 },
    { age: 30, text: "Get car, get startup financing", changes: { cash: 6500, happiness: 15, stress: 14, focus: 14, flow: 11, debt: 90000, creditScore: 720, monthlyExpenses: { rent: 3400, childcare: 0, groceries: 950, utilities: 340, gas: 350, insurance: 450, support: 0 } }, duration: 2000, intensity: 2.4, timeScale: 1.2 },
    { age: 31, text: "Funder refuses Series A - SELL STARTUP", changes: { cash: 4200, happiness: 8, stress: 18, mentalHealth: 7, flow: 4, debt: 85000, creditScore: 690, monthlyExpenses: { rent: 3500, childcare: 0, groceries: 1000, utilities: 360, gas: 380, insurance: 480, support: 0 } }, duration: 3500, intensity: 3.2, timeScale: 2.2 },
    { age: 32, text: "Start consulting", changes: { cash: 12000, stress: 16, happiness: 7, social: 6, physicalHealth: 6, creditScore: 710, monthlyExpenses: { rent: 3600, childcare: 0, groceries: 1050, utilities: 380, gas: 400, insurance: 500, support: 0 } }, duration: 2000, intensity: 2.8, timeScale: 1.6 },
    { age: 33, text: "Start new company while consulting", changes: { cash: 11500, flow: 12, happiness: 11, stress: 17, focus: 15, debt: 78000, creditScore: 720, monthlyExpenses: { rent: 3700, childcare: 0, groceries: 1100, utilities: 400, gas: 420, insurance: 520, support: 0 } }, duration: 2500, intensity: 2.6, timeScale: 1.4 },
    
    { age: 34, text: "First child born", changes: { cash: 8500, happiness: 18, stress: 19, physicalHealth: 5, social: 10, focus: 10, debt: 60000, creditScore: 740, monthlyExpenses: { rent: 4500, childcare: 1800, groceries: 1700, utilities: 520, gas: 550, insurance: 720, support: 0 } }, duration: 3000, intensity: 3.5, timeScale: 0.5 },
    { age: 34, text: "New startup gets funded - Hire staff", changes: { cash: 9000, happiness: 13, stress: 15, flow: 14, social: 12, debt: 72000, creditScore: 735, monthlyExpenses: { rent: 3800, childcare: 0, groceries: 1150, utilities: 420, gas: 450, insurance: 540, support: 0 } }, duration: 2000, intensity: 2.5, timeScale: 1 },
    { age: 35, text: "Raise Seed round - Founder salary", changes: { cash: 11000, happiness: 14, stress: 16, purpose: 12, debt: 65000, creditScore: 745, monthlyExpenses: { rent: 3900, childcare: 0, groceries: 1200, utilities: 440, gas: 470, insurance: 560, support: 0 } }, duration: 2000, intensity: 2.4, timeScale: 0.8 },
    
    // --- UPDATED AGES BELOW ---
    { age: 37, text: "Second child born", changes: { cash: 7000, happiness: 17, stress: 22, physicalHealth: 4, focus: 7, mentalHealth: 9, debt: 55000, creditScore: 730, monthlyExpenses: { rent: 5200, childcare: 3600, groceries: 2200, utilities: 580, gas: 600, insurance: 850, support: 0 } }, duration: 3000, intensity: 3.8, timeScale: 0.5 },
    { age: 37, text: "STARTUP FAILS", changes: { cash: 2500, happiness: 6, stress: 25, mentalHealth: 6, flow: 3, purpose: 6, debt: 58000, creditScore: 680, monthlyExpenses: { rent: 5400, childcare: 3800, groceries: 2400, utilities: 620, gas: 620, insurance: 900, support: 0 } }, duration: 4000, intensity: 4.5, timeScale: 2.5 },
    { age: 38, text: "Back to consulting", changes: { cash: 10000, stress: 24, happiness: 5, physicalHealth: 3, social: 5, debt: 55000, creditScore: 695, monthlyExpenses: { rent: 5600, childcare: 4000, groceries: 2500, utilities: 650, gas: 650, insurance: 950, support: 0 } }, duration: 2000, intensity: 3.5, timeScale: 1.8 },
    { age: 39, text: "Job at BigCo", changes: { cash: 14000, stress: 20, happiness: 6, focus: 8, flow: 4, debt: 48000, creditScore: 710, monthlyExpenses: { rent: 5800, childcare: 4200, groceries: 2600, utilities: 680, gas: 680, insurance: 1000, support: 0 } }, duration: 2000, intensity: 3, timeScale: 1.5 },
    { age: 40, text: "Startup #4 gets Seed, then Series A", changes: { cash: 13000, happiness: 12, stress: 21, flow: 11, purpose: 11, debt: 40000, creditScore: 725, monthlyExpenses: { rent: 6000, childcare: 4500, groceries: 2700, utilities: 720, gas: 700, insurance: 1050, support: 0 } }, duration: 2500, intensity: 3.2, timeScale: 1.2 },
    { age: 42, text: "Inc 500 Fastest Growing - SELL FOR PROFIT", changes: { cash: 45000, happiness: 15, stress: 18, purpose: 13, debt: 0, creditScore: 780, monthlyExpenses: { rent: 6200, childcare: 4700, groceries: 2900, utilities: 750, gas: 720, insurance: 1100, support: 0 } }, duration: 3000, intensity: 3.8, timeScale: 0.4 },
    { age: 43, text: "Move to San Diego", changes: { happiness: 16, physicalHealth: 6, mentalHealth: 10, social: 11, cash: 42000, monthlyExpenses: { rent: 4800, childcare: 3200, groceries: 2500, utilities: 600, gas: 650, insurance: 900, support: 0 } }, duration: 2000, intensity: 2.5, timeScale: 0.7 },
    { age: 44, text: "Fund partner's startup - Full-time childcare", changes: { cash: 15000, happiness: 14, stress: 16, social: 9, flow: 8, creditScore: 760, monthlyExpenses: { rent: 5000, childcare: 3500, groceries: 2600, utilities: 630, gas: 680, insurance: 950, support: 0 } }, duration: 2500, intensity: 2.6, timeScale: 1.3 },
    { age: 45, text: "GET DIVORCED", changes: { cash: 3000, happiness: 4, stress: 28, mentalHealth: 4, social: 4, debt: 15000, physicalHealth: 3, creditScore: 640, monthlyExpenses: { rent: 3200, childcare: 2000, groceries: 1400, utilities: 420, gas: 500, insurance: 600, support: 3500 } }, duration: 4500, intensity: 5, timeScale: 3 },
    { age: 46, text: "Spousal & child support added - Startup fails", changes: { cash: -2000, happiness: 2, stress: 32, mentalHealth: 3, purpose: 4, debt: 35000, creditScore: 590, monthlyExpenses: { rent: 3400, childcare: 2200, groceries: 1200, utilities: 450, gas: 520, insurance: 550, support: 4200 } }, duration: 4000, intensity: 5.5, timeScale: 2.8 },
    { age: 47, text: "Mental health break", changes: { cash: -3000, stress: 35, mentalHealth: 2, physicalHealth: 2, social: 2, debt: 48000, creditScore: 540, monthlyExpenses: { rent: 2800, childcare: 1500, groceries: 900, utilities: 380, gas: 450, insurance: 400, support: 4200 } }, duration: 5000, intensity: 6, timeScale: 3.5 },
    { age: 48, text: "Start consulting again", changes: { cash: 4500, stress: 33, happiness: 3, focus: 6, debt: 52000, creditScore: 520, monthlyExpenses: { rent: 2900, childcare: 1600, groceries: 950, utilities: 400, gas: 470, insurance: 420, support: 4200 } }, duration: 2500, intensity: 5, timeScale: 2 },
    { age: 48, text: "Go all-in at new company", changes: { cash: 3800, happiness: 7, flow: 9, stress: 30, purpose: 9, debt: 50000, creditScore: 535, monthlyExpenses: { rent: 3000, childcare: 1200, groceries: 1000, utilities: 420, gas: 490, insurance: 450, support: 4200 } }, duration: 2500, intensity: 4.5, timeScale: 1.5 },
    { age: 48, text: "Get funding!", changes: { cash: 7500, happiness: 10, stress: 28, flow: 12, purpose: 11, debt: 48000, creditScore: 560, monthlyExpenses: { rent: 3100, childcare: 800, groceries: 1050, utilities: 440, gas: 510, insurance: 470, support: 4200 } }, duration: 2000, intensity: 4, timeScale: 0.8 },
    { age: 49, text: "Partner loses private keys - LOSE EVERYTHING", changes: { cash: -5000, happiness: 1, stress: 38, mentalHealth: 1, purpose: 2, flow: 1, debt: 68000, physicalHealth: 1, creditScore: 480, monthlyExpenses: { rent: 2400, childcare: 0, groceries: 800, utilities: 350, gas: 400, insurance: 300, support: 4200 } }, duration: 6000, intensity: 7, timeScale: 4 },
    { age: 49, text: "No income. Mounting debt. Survival mode.", changes: { cash: -6000, stress: 40, happiness: 0, mentalHealth: 1, social: 1, debt: 85000, creditScore: 420, monthlyExpenses: { rent: 1800, childcare: 0, groceries: 600, utilities: 280, gas: 350, insurance: 200, support: 4200 } }, duration: 5000, intensity: 7.5, timeScale: 4.5 }
  ];

  // Auto-start simulation on mount
  useEffect(() => {
    setIsPlaying(true);
  }, []);

  // Image Transition Logic - Map each event to an image
  useEffect(() => {
    // Map current event to image
    const imagePath = IMAGE_MAP[currentEvent] || IMAGE_MAP[0];
    
    // Handle red background for mental health break
    if (imagePath === "RED_BACKGROUND") {
      setNextBg("RED_BACKGROUND");
      setIsFading(true);
      
      const timer = setTimeout(() => {
        setActiveBg("RED_BACKGROUND");
        setIsFading(false);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
    
    if (imagePath && imagePath !== activeBg && imagePath !== "RED_BACKGROUND") {
      setNextBg(imagePath);
      setIsFading(true);
      
      const timer = setTimeout(() => {
        setActiveBg(imagePath);
        setIsFading(false);
      }, 1000); // Duration matches CSS transition
      
      return () => clearTimeout(timer);
    }
  }, [currentEvent, activeBg]);

  useEffect(() => {
    if (!isPlaying) return;
    
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }

    if (currentEvent >= lifeEvents.length) {
      setIsPlaying(false);
      // Trigger Hail Mary sequence after a brief delay
      setTimeout(() => {
        setShowHailMary(true);
      }, 2000);
      return;
    }

    const event = lifeEvents[currentEvent];
    setIntensity(event.intensity);
    // Use constant timeScale instead of event-specific timeScale
    setTimeScale(CONSTANT_TIME_SCALE);
    
    const timer = setTimeout(() => {
      setStats(prev => ({
        ...prev,
        age: event.age,
        ...event.changes
      }));
      setCurrentEvent(prev => prev + 1);
    }, event.duration / CONSTANT_TIME_SCALE);

    return () => clearTimeout(timer);
  }, [isPlaying, currentEvent]);

  // Hail Mary choice outcomes
  const handleHailMaryChoice = (choice) => {
    setHailMaryChoice(choice);
    // Set the ending image for this choice
    setHailMaryImage(ENDING_IMAGES[choice]);
    
    // Different outcomes based on choice
    const outcomes = {
      consulting: {
        title: "THE CONSULTANT'S PATH",
        text: "You focus on rebuilding through consulting. Steady income flows in. You pay down debt slowly but surely. Life becomes stable, predictable. You find peace in routine, but wonder if there's more...",
        changes: {
          cash: 8000,
          happiness: 8,
          stress: 15,
          mentalHealth: 10,
          purpose: 7,
          debt: 40000,
          creditScore: 580,
          monthlyExpenses: { rent: 2000, childcare: 0, groceries: 800, utilities: 300, gas: 400, insurance: 300, support: 4200 }
        }
      },
      ventures: {
        title: "THE ENTREPRENEUR'S GAMBLE",
        text: "You launch Startup #5. This time feels different. You've learned from every failure. The product resonates. Investors take notice. Series A closes. You're back in the game, but the pressure is immense...",
        changes: {
          cash: 15000,
          happiness: 12,
          stress: 25,
          mentalHealth: 9,
          purpose: 15,
          flow: 14,
          debt: 35000,
          creditScore: 620,
          monthlyExpenses: { rent: 3500, childcare: 0, groceries: 1200, utilities: 450, gas: 500, insurance: 500, support: 4200 }
        }
      },
      love: {
        title: "FINDING LOVE AGAIN",
        text: "You meet someone special. They see past your failures, your debt, your struggles. They believe in you. Together, you build something beautiful. Love doesn't solve everything, but it makes the journey worthwhile...",
        changes: {
          cash: 5000,
          happiness: 16,
          stress: 18,
          mentalHealth: 12,
          social: 15,
          purpose: 10,
          debt: 45000,
          creditScore: 600,
          monthlyExpenses: { rent: 2800, childcare: 0, groceries: 1000, utilities: 400, gas: 450, insurance: 400, support: 4200 }
        }
      },
      family: {
        title: "FOCUS ON FAMILY",
        text: "You prioritize your children. You take a stable job, reduce expenses, spend quality time. The kids thrive. You find meaning in being present. The financial struggle continues, but your heart is full...",
        changes: {
          cash: 3000,
          happiness: 14,
          stress: 20,
          mentalHealth: 11,
          social: 12,
          purpose: 13,
          debt: 50000,
          creditScore: 570,
          monthlyExpenses: { rent: 1800, childcare: 0, groceries: 700, utilities: 280, gas: 350, insurance: 250, support: 4200 }
        }
      }
    };

    const outcome = outcomes[choice];
    setHailMaryOutcome(outcome);
    
    // Update stats based on choice
    setTimeout(() => {
      setStats(prev => ({
        ...prev,
        age: 50,
        ...outcome.changes
      }));
    }, 1000);
  };

  const startGame = () => {
    setIsPlaying(true);
    if (currentEvent >= lifeEvents.length) {
      setCurrentEvent(0);
      resetGame();
    }
  };

  const resetGame = () => {
    setIsPlaying(false);
    setCurrentEvent(0);
    // Reset images
    setActiveBg(IMAGE_MAP[0]);
    setNextBg(IMAGE_MAP[0]);
    setStats({
      age: 18,
      cash: 120,
      happiness: 10,
      physicalHealth: 10,
      stress: 0,
      social: 10,
      mentalHealth: 8,
      focus: 5,
      flow: 5,
      purpose: 5,
      debt: 0,
      creditScore: 720,
      monthlyExpenses: { rent: 0, childcare: 0, groceries: 200, utilities: 0, gas: 0, insurance: 0, support: 0 }
    });
    setIntensity(1);
    setTimeScale(CONSTANT_TIME_SCALE);
    // Reset Hail Mary states
    setShowHailMary(false);
    setHailMaryChoice(null);
    setHailMaryOutcome(null);
    setHailMaryImage(null);
  };

  const getBarColor = (value, max = 20, reverse = false) => {
    const percent = (value / max) * 100;
    if (reverse) {
      if (percent > 75) return 'bg-red-600';
      if (percent > 50) return 'bg-orange-500';
      if (percent > 25) return 'bg-yellow-500';
      return 'bg-green-500';
    }
    if (percent > 75) return 'bg-green-500';
    if (percent > 50) return 'bg-yellow-500';
    if (percent > 25) return 'bg-orange-500';
    return 'bg-red-600';
  };

  const getCreditScoreColor = (score) => {
    if (score >= 740) return 'text-green-400';
    if (score >= 670) return 'text-yellow-400';
    if (score >= 580) return 'text-orange-400';
    return 'text-red-500';
  };

  const getTotalMonthlyExpenses = () => {
    const { rent, childcare, groceries, utilities, gas, insurance, support } = stats.monthlyExpenses;
    return rent + childcare + groceries + utilities + gas + insurance + support;
  };

  const StatBar = ({ label, value, max = 20, reverse = false, icon: Icon }) => {
    const percent = Math.min(Math.max((value / max) * 100, 0), 100);
    return (
      <div className="mb-3 relative z-20">
        <div className="flex justify-between text-xs mb-1 uppercase tracking-wider text-white drop-shadow-md">
          <span className="flex items-center gap-2 font-bold">
            {Icon && <Icon size={12} />}
            {label}
          </span>
          <span className="font-mono">{Math.round(value)}/{max}</span>
        </div>
        <div className="w-full bg-black/60 h-3 border border-gray-500 backdrop-blur-sm">
          <div 
            className={`h-full ${getBarColor(value, max, reverse)} transition-all duration-300`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  };

  const glowIntensity = Math.min(intensity * 10, 50);
  const totalExpenses = getTotalMonthlyExpenses();
  const currentEventData = currentEvent < lifeEvents.length ? lifeEvents[currentEvent] : lifeEvents[lifeEvents.length - 1];
  const isGameOver = currentEvent >= lifeEvents.length;

  return (
    <div className="w-full h-screen bg-black text-green-400 font-mono overflow-hidden relative selection:bg-green-900">
      
      {/* --- BACKGROUND IMAGE LAYER - FULL SCREEN AND PROMINENT --- */}
      <div className="absolute inset-0 z-0">
        {activeBg === "RED_BACKGROUND" ? (
          <div className="absolute inset-0 bg-red-900 transition-none" />
        ) : (
          <img 
            src={activeBg} 
            alt="Background" 
            className="absolute inset-0 w-full h-full object-cover transition-none"
          />
        )}
        {nextBg === "RED_BACKGROUND" ? (
          <div className={`absolute inset-0 bg-red-900 transition-opacity duration-1000 ${isFading ? 'opacity-100' : 'opacity-0'}`} />
        ) : nextBg && nextBg !== "RED_BACKGROUND" ? (
          <img 
            src={nextBg} 
            alt="Background Transition" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isFading ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : null}
        {/* Lighter overlay to keep background prominent (skip for red background) */}
        {activeBg !== "RED_BACKGROUND" && (
          <div className="absolute inset-0 bg-black/30" />
        )}
      </div>

      {/* --- BACKGROUND EFFECTS --- */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, transparent ${100 - glowIntensity}%, rgba(0,0,0,0.6) 100%)`,
        }}
      />
      
      <div 
        className="absolute inset-0 pointer-events-none opacity-10 z-0"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)',
          backgroundSize: '100% 4px'
        }}
      />

      {/* --- TOP HUD BAR --- */}
      <div className={`absolute top-0 left-0 right-0 z-20 bg-black/80 backdrop-blur-md border-b-2 border-green-500/50 p-3 ${intensity > 6 ? 'animate-pulse' : ''}`}>
        <div className="flex justify-between items-center max-w-full">
          <div className="flex items-center gap-6">
            <div className="text-4xl font-bold tracking-tighter" style={{
              textShadow: `0 0 ${glowIntensity}px ${intensity > 5 ? 'red' : '#00ff00'}`,
              color: intensity > 6 ? '#ff0000' : intensity > 4 ? '#ffa500' : '#00ff00'
            }}>
              AGE: {stats.age}
            </div>
            <div className="text-xs text-green-300 uppercase tracking-widest font-bold">
              Speed: {timeScale.toFixed(1)}x
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className={`text-2xl font-bold ${stats.cash < 0 ? 'text-red-500' : 'text-green-400'} drop-shadow-md`}>
              ${stats.cash.toLocaleString()}
            </div>
            {stats.debt > 0 && (
              <div className="text-lg text-red-500 font-bold animate-pulse bg-black/70 px-3 py-1 rounded">
                DEBT: -${stats.debt.toLocaleString()}
              </div>
            )}
            <div className={`text-sm font-bold ${getCreditScoreColor(stats.creditScore)} bg-black/70 px-3 py-1 rounded`}>
              CREDIT: {stats.creditScore}
            </div>
          </div>
        </div>
      </div>

      {/* --- LEFT SIDEBAR HUD --- */}
      <div className="absolute left-0 top-20 bottom-20 z-20 w-64 bg-black/80 backdrop-blur-md border-r-2 border-green-500/50 p-4 overflow-y-auto">
        <div className="space-y-4">
          <div className="text-xs text-green-400 uppercase tracking-widest font-bold mb-3 text-center border-b border-green-500/30 pb-2">
            STATS
          </div>
          <StatBar label="Happiness" value={stats.happiness} icon={Heart} />
          <StatBar label="Mental Health" value={stats.mentalHealth} icon={Brain} />
          <StatBar label="Purpose" value={stats.purpose} icon={Zap} />
          <StatBar label="Stress" value={stats.stress} max={40} reverse icon={Activity} />
          <StatBar label="Social" value={stats.social} icon={Users} />
          <StatBar label="Flow" value={stats.flow} icon={Activity} />
        </div>
      </div>

      {/* --- RIGHT SIDEBAR HUD - EVENT TEXT --- */}
      <div className="absolute right-0 top-20 bottom-20 z-20 w-80 bg-black/80 backdrop-blur-md border-l-2 border-green-500/50 p-6 flex flex-col">
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          {isGameOver && !showHailMary ? (
            <div className="animate-bounce">
              <div className="text-5xl text-red-600 font-bold mb-4 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">GAME OVER</div>
              <div className="text-xl text-green-400 bg-black/80 px-4 py-2 rounded">SURVIVAL MODE ACTIVE</div>
            </div>
          ) : (
            <div className={`transition-all duration-300 transform ${intensity > 2 ? 'scale-110' : ''}`}>
              <div className="text-xs text-green-400 mb-3 uppercase tracking-widest bg-black/60 inline-block px-3 py-1 rounded">Current Event</div>
              <div 
                className="text-xl font-bold leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,1)]"
                style={{
                   textShadow: '0 4px 4px rgba(0,0,0,1)',
                   color: intensity > 4 ? '#ff6b6b' : '#ffffff'
                }}
              >
                 {currentEventData ? currentEventData.text : "Loading..."}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --- HAIL MARY ENDING SEQUENCE --- */}
      {showHailMary && (
        <div className="absolute inset-0 z-30 flex items-center justify-center">
          {/* Ending background image */}
          {hailMaryImage && (
            <div className="absolute inset-0 z-0">
              <img 
                src={hailMaryImage} 
                alt="Ending" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/70" />
            </div>
          )}
          {!hailMaryImage && (
            <div className="absolute inset-0 z-0 bg-black/90 backdrop-blur-md" />
          )}
          <div className="relative z-10 max-w-4xl mx-auto p-8 text-center">
            {!hailMaryChoice ? (
              <>
                <div className="text-6xl font-bold mb-6 text-yellow-400 animate-pulse drop-shadow-[0_0_20px_rgba(255,255,0,0.5)]">
                  GAME OVER... OR IS IT?
                </div>
                <div className="text-2xl text-white mb-8 font-bold">
                  Age 50. You're at rock bottom. But you're still breathing. Still fighting.
                </div>
                <div className="text-xl text-green-300 mb-12">
                  What path do you choose?
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button
                    onClick={() => handleHailMaryChoice('consulting')}
                    className="bg-blue-900/80 hover:bg-blue-800 border-2 border-blue-500 text-white p-6 rounded-lg transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                  >
                    <div className="text-2xl font-bold mb-2">💼 Keep Consulting</div>
                    <div className="text-sm opacity-90">Stability. Steady income. Pay down debt slowly.</div>
                  </button>
                  
                  <button
                    onClick={() => handleHailMaryChoice('ventures')}
                    className="bg-purple-900/80 hover:bg-purple-800 border-2 border-purple-500 text-white p-6 rounded-lg transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                  >
                    <div className="text-2xl font-bold mb-2">🚀 New Ventures</div>
                    <div className="text-sm opacity-90">Startup #5. High risk. High reward. All or nothing.</div>
                  </button>
                  
                  <button
                    onClick={() => handleHailMaryChoice('love')}
                    className="bg-pink-900/80 hover:bg-pink-800 border-2 border-pink-500 text-white p-6 rounded-lg transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]"
                  >
                    <div className="text-2xl font-bold mb-2">❤️ Find Love</div>
                    <div className="text-sm opacity-90">Open your heart. Build a life together. Find meaning.</div>
                  </button>
                  
                  <button
                    onClick={() => handleHailMaryChoice('family')}
                    className="bg-green-900/80 hover:bg-green-800 border-2 border-green-500 text-white p-6 rounded-lg transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                  >
                    <div className="text-2xl font-bold mb-2">👨‍👩‍👧‍👦 Focus on Family</div>
                    <div className="text-sm opacity-90">Prioritize your children. Be present. Find peace.</div>
                  </button>
                </div>
              </>
            ) : hailMaryOutcome ? (
              <div className="animate-fade-in">
                <div className="text-5xl font-bold mb-6 text-green-400 drop-shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                  {hailMaryOutcome.title}
                </div>
                <div className="text-xl text-white mb-8 leading-relaxed max-w-2xl mx-auto">
                  {hailMaryOutcome.text}
                </div>
                <div className="text-lg text-green-300 mb-8">
                  Age 50 → Age 55: The journey continues...
                </div>
                <button
                  onClick={resetGame}
                  className="bg-green-900/90 hover:bg-green-800 text-white py-4 px-8 rounded-lg uppercase tracking-widest font-bold text-xl transition-colors backdrop-blur-md border-2 border-green-500"
                >
                  <RotateCcw size={24} className="inline mr-2" /> Play Again
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* --- BOTTOM HUD BAR - EXPENSES & CONTROLS --- */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/80 backdrop-blur-md border-t-2 border-green-500/50 p-4">
        <div className="flex justify-between items-center gap-6">
          {/* Monthly Expenses */}
          <div className="flex-1 border-r border-green-500/30 pr-6">
            <div className="text-xs font-bold mb-2 text-green-400 uppercase tracking-widest">
              Monthly Expenses: <span className="text-red-400">-${totalExpenses.toLocaleString()}</span>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-mono opacity-90 text-white">
              {stats.monthlyExpenses.rent > 0 && (
                <div className="flex gap-1">
                  <span>Rent:</span>
                  <span className="text-red-300">${stats.monthlyExpenses.rent}</span>
                </div>
              )}
              {stats.monthlyExpenses.childcare > 0 && (
                <div className="flex gap-1">
                  <span>Childcare:</span>
                  <span className="text-red-300">${stats.monthlyExpenses.childcare}</span>
                </div>
              )}
              {stats.monthlyExpenses.groceries > 0 && (
                <div className="flex gap-1">
                  <span>Groceries:</span>
                  <span className="text-orange-300">${stats.monthlyExpenses.groceries}</span>
                </div>
              )}
              {stats.monthlyExpenses.utilities > 0 && (
                <div className="flex gap-1">
                  <span>Utilities:</span>
                  <span className="text-orange-300">${stats.monthlyExpenses.utilities}</span>
                </div>
              )}
              {stats.monthlyExpenses.insurance > 0 && (
                <div className="flex gap-1">
                  <span>Insurance:</span>
                  <span className="text-orange-300">${stats.monthlyExpenses.insurance}</span>
                </div>
              )}
              {stats.monthlyExpenses.support > 0 && (
                <div className="flex gap-1">
                  <span>Support:</span>
                  <span className="text-red-500 font-bold">${stats.monthlyExpenses.support}</span>
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex-shrink-0">
            {!isPlaying && !isGameOver && (
              <button 
                onClick={startGame}
                className="bg-green-900/90 hover:bg-green-800 text-green-100 py-3 px-6 rounded uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-colors backdrop-blur-md"
              >
                <Play size={18} /> Start
              </button>
            )}
            {isPlaying && (
              <button 
                onClick={() => setIsPlaying(false)}
                className="bg-black/60 text-green-400 py-3 px-6 rounded uppercase tracking-widest font-bold hover:bg-green-900/50 transition-colors backdrop-blur-md border border-green-500/50"
              >
                Pause
              </button>
            )}
            {isGameOver && !showHailMary && (
              <button 
                onClick={resetGame}
                className="bg-red-900/90 hover:bg-red-800 text-white py-3 px-6 rounded uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-colors backdrop-blur-md"
              >
                <RotateCcw size={18} /> Restart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifePOVGame;

