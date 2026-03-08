import { COGNITIVE_SKILLS, SCHOOL_SUBJECTS, AGE_GROUPS } from '../data/CurriculumFramework';
import { createCharacterInteraction } from '../components/characters/CharacterEducationSystem';

export class CognitiveActivityGenerator {
  static generateDailyPlan(childAge, focusSkills = []) {
    const activities = [];
    const activityCount = 3 + Math.floor(Math.random() * 2); // 3-4 activities
    
    for (let i = 0; i < activityCount; i++) {
      const activity = this.generateActivity(childAge, focusSkills);
      activities.push(activity);
    }
    
    return activities;
  }
  
  static generateActivity(childAge, focusSkills) {
    const skill = this.selectCognitiveSkill(focusSkills);
    const subject = this.selectSchoolSubject(skill);
    const characterInteraction = createCharacterInteraction('learning activity', skill, 'medium');
    
    return {
      id: Date.now() + Math.random(),
      title: this.generateActivityTitle(skill, subject),
      description: this.generateActivityDescription(skill, subject, childAge),
      skill,
      subject,
      duration: this.calculateDuration(childAge),
      materials: this.getRequiredMaterials(subject),
      character: characterInteraction,
      instructions: this.generateStepByStepInstructions(skill, subject),
      learningObjectives: this.getLearningObjectives(skill, subject)
    };
  }
  
  static selectCognitiveSkill(focusSkills) {
    if (focusSkills.length > 0) {
      return focusSkills[Math.floor(Math.random() * focusSkills.length)];
    }
    
    const allSkills = Object.values(COGNITIVE_SKILLS).flat();
    return allSkills[Math.floor(Math.random() * allSkills.length)];
  }
  
  static selectSchoolSubject(skill) {
    // Map cognitive skills to school subjects
    const skillToSubject = {
      'counting': 'math',
      'shapes': 'math', 
      'patterns': 'math',
      'phonics': 'language_arts',
      'vocabulary': 'language_arts',
      'observation': 'science',
      'classification': 'science'
    };
    
    return skillToSubject[skill] || 'math';
  }
  
  static generateActivityTitle(skill, subject) {
    const titles = {
      math: ["Number Adventure", "Shape Safari", "Pattern Party", "Counting Quest"],
      language_arts: ["Word Wonderland", "Story Safari", "Phonics Fun", "Vocabulary Voyage"],
      science: ["Discovery Lab", "Nature Explorer", "Experiment Time", "Observation Station"],
      art_music: ["Color Carnival", "Rhythm Rally", "Creative Corner", "Art Adventure"]
    };
    
    const subjectTitles = titles[subject] || titles.math;
    return subjectTitles[Math.floor(Math.random() * subjectTitles.length)];
  }
  
  static generateActivityDescription(skill, subject, age) {
    return `A fun ${subject.replace('_', ' ')} activity to develop ${skill.replace('_', ' ')} skills for ${age} year olds.`;
  }
  
  static calculateDuration(age) {
    return age < 5 ? 10 : 15; // 10 mins for younger, 15 for older
  }
  
  static getRequiredMaterials(subject) {
    const materials = {
      math: ["paper", "crayons", "counting objects"],
      language_arts: ["paper", "pencils", "picture books"],
      science: ["magnifying glass", "nature items", "containers"],
      art_music: ["paper", "crayons", "musical instruments"]
    };
    return materials[subject] || ["paper", "crayons"];
  }
  
  static generateStepByStepInstructions(skill, subject) {
    return [
      "Gather your materials",
      "Find a comfortable workspace", 
      "Follow the activity guide",
      "Take your time and have fun!",
      "Celebrate your learning!"
    ];
  }
  
  static getLearningObjectives(skill, subject) {
    return [
      `Develop ${skill.replace('_', ' ')} skills`,
      `Build ${subject.replace('_', ' ')} knowledge`,
      "Enhance problem-solving abilities",
      "Boost confidence in learning"
    ];
  }
}
