import { publicAsset } from '../utils/publicAsset';

export type ProjectCategory = 'AI/ML' | 'Django' | 'Web';

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  categories: ProjectCategory[];
  repositoryUrl: string;
  repositoryLabel: string;
  previewImage?: string;
  previewAlt?: string;
};

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'AI/ML',
  'Django',
  'Web',
];

export const projects: Project[] = [
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction Model',
    description:
      'Predicts house prices from location, area, bedroom count, and amenities. The work includes exploratory analysis, feature engineering, and comparison of regression models.',
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
    categories: ['AI/ML'],
    repositoryUrl: 'https://github.com/git-sahi/House-Price-Prediction-Model',
    repositoryLabel: 'View repository',
    previewImage: publicAsset('images/projects/house-price-prediction.jpg'),
    previewAlt: 'House price prediction project preview',
  },
  {
    id: 'credit-card-approval',
    title: 'Credit Card Approval Predictor',
    description:
      'Predicts credit-card approval outcomes from historical applicant data, with preprocessing, feature engineering, and a comparison of Logistic Regression and Random Forest.',
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
    categories: ['AI/ML'],
    repositoryUrl: 'https://github.com/git-sahi/MiniProject---Credit-card-approval-predictor',
    repositoryLabel: 'View repository',
    previewImage: publicAsset('images/projects/credit-card-approval.jpg'),
    previewAlt: 'Credit card approval project preview',
  },
  {
    id: 'django-study-tracker',
    title: 'Django Study Tracker',
    description:
      'Organizes subjects and study sessions, including duration, dates, and notes. Its dashboard summarizes study hours, recent sessions, and the most-studied subject.',
    technologies: ['Django', 'SQLite', 'Bootstrap'],
    categories: ['Django', 'Web'],
    repositoryUrl: 'https://github.com/git-sahi/Django-Study-Tracker-App',
    repositoryLabel: 'View repository',
    previewImage: publicAsset('images/projects/study-tracker.jpg'),
    previewAlt: 'Study tracker project preview',
  },
  {
    id: 'yolo-object-detection',
    title: 'YOLO Object Detection for Visually Impaired People',
    description:
      'A fine-tuned YOLO object detector intended to support visually impaired users with voice output and depth-based distance information.',
    technologies: ['Python', 'YOLO', 'OpenCV', 'gTTS'],
    categories: ['AI/ML'],
    repositoryUrl: 'https://github.com/git-sahi/vip_object_detection',
    repositoryLabel: 'View repository',
    previewImage: publicAsset('images/projects/object-detection-system.jpg'),
    previewAlt: 'Object detection project preview',
  },
];
