export interface AcademicStandard {
  grade: 'K' | '1' | '2' | '3' | '4' | '5';
  subject: 'math' | 'science';
  domain: string;
  standard: string;
  description: string;
}

export const academicStandards: { [key: string]: AcademicStandard } = {
  'math_k_counting': {
    grade: 'K',
    subject: 'math',
    domain: 'Counting & Cardinality',
    standard: 'K.CC.A.1',
    description: 'Count to 100 by ones and by tens'
  },
  'math_k_operations': {
    grade: 'K',
    subject: 'math', 
    domain: 'Operations & Algebraic Thinking',
    standard: 'K.OA.A.1',
    description: 'Represent addition and subtraction with objects'
  },
  'math_1_operations': {
    grade: '1',
    subject: 'math',
    domain: 'Operations & Algebraic Thinking',
    standard: '1.OA.A.1',
    description: 'Use addition and subtraction within 20 to solve word problems'
  },
  'math_1_placevalue': {
    grade: '1',
    subject: 'math',
    domain: 'Number & Operations in Base Ten',
    standard: '1.NBT.B.2',
    description: 'Understand that the two digits of a two-digit number represent amounts of tens and ones'
  },
  'science_k_living': {
    grade: 'K',
    subject: 'science',
    domain: 'Life Sciences',
    standard: 'K-LS1-1',
    description: 'Use observations to describe patterns of what plants and animals need to survive'
  },
  'science_1_living': {
    grade: '1',
    subject: 'science',
    domain: 'Life Sciences',
    standard: '1-LS1-1',
    description: 'Use materials to design a solution to a human problem by mimicking how plants and/or animals use their external parts'
  }
};

export const academicLevels = [
  { grade: 'K', label: { en: 'Kindergarten', es: 'Kindergarten' }, color: '#FF6B6B' },
  { grade: '1', label: { en: '1st Grade', es: '1er Grado' }, color: '#4ECDC4' },
  { grade: '2', label: { en: '2nd Grade', es: '2do Grado' }, color: '#45B7D1' },
  { grade: '3', label: { en: '3rd Grade', es: '3er Grado' }, color: '#96CEB4' },
  { grade: '4', label: { en: '4th Grade', es: '4to Grado' }, color: '#FFD166' },
  { grade: '5', label: { en: '5th Grade', es: '5to Grado' }, color: '#AEC6CF' }
];

export const getQuestionsByGrade = (grade: string, subject: 'math' | 'science') => {
  return Object.values(academicStandards)
    .filter(standard => standard.grade === grade && standard.subject === subject);
};