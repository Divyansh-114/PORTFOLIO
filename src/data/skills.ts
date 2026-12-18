import { profile } from './profile'

export const skills = [
  { id: 'languages', title: 'Programming Languages', technologies: ['Python', 'C++', 'SQL', 'Java (Foundational)'] },
  { id: 'ml', title: 'Machine Learning', technologies: ['Scikit-learn', 'Regression', 'Classification', 'Ensemble Learning', 'Feature Engineering', 'Cross-validation', 'Hyperparameter Optimization', 'Model Evaluation', 'Explainable AI'] },
  { id: 'vision', title: 'Deep Learning & Computer Vision', technologies: ['TensorFlow', 'Keras', 'CNNs', 'Transfer Learning', 'Image Classification', 'Image Preprocessing', 'Data Augmentation'] },
  { id: 'data', title: 'Data Science & Statistics', technologies: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'SciPy', 'Statsmodels', 'Exploratory Data Analysis', 'Statistical Analysis'] },
  { id: 'nlp', title: 'Natural Language Processing', technologies: ['NLTK', 'Text Preprocessing', 'Word Embeddings', 'RNN', 'LSTM', 'Sentiment Analysis'] },
  { id: 'bi', title: 'Data Analytics & BI', technologies: ['Power BI', 'Dashboard Development', 'Business Analytics', 'Data Visualization'] },
  { id: 'apps', title: 'Backend & Deployment', technologies: ['FastAPI', 'Flask', 'Streamlit', 'REST APIs', 'Supabase', 'PostgreSQL', 'Vercel'] },
  { id: 'tools', title: 'Development Tools', technologies: ['Git', 'GitHub', 'Google Colab', 'Jupyter Notebook', 'VS Code', 'React', 'Tailwind CSS'] },
  { id: 'dsa', title: 'Data Structures & Algorithms', technologies: [profile.solved + ' Problems Solved', 'Graph Algorithms', 'Dynamic Programming', 'Trees', 'Backtracking', 'Greedy Algorithms'] },
] as const

export const currentlyLearning = ['PyTorch', 'OpenCV', 'YOLO', 'MLOps', 'Advanced Computer Vision']
