import { profile } from './profile'

export const categories = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Data Analytics', 'NLP', 'Generative AI'] as const

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

interface ArchitectureNode {
  title: string
  detail: string
}

export interface ModelComparisonRow {
  model: string
  validationMae: number
  testMae: number
  testR2: number
  selected?: boolean
}

export interface Project {
  id: string
  slug: string
  title: string
  subtitle?: string
  description: string
  detailedDescription: string
  category: string
  filters: readonly (typeof categories)[number][]
  technologies: string[]
  highlights: string[]
  highlightScope?: string
  githubUrl: string
  liveDemoUrl: string
  liveDemoAvailable?: boolean
  notebookUrl: string
  videoDemoUrl: string
  documentationUrl: string
  thumbnail?: ProjectImage
  screenshots: ProjectImage[]
  achievements: string[]
  modelMetrics: { label: string; value: string; sourceUrl?: string }[]
  evaluation?: {
    title: string
    protocol: string
    sourceUrl: string
    comparison?: ModelComparisonRow[]
  }
  evaluationFigures: ProjectImage[]
  inferenceExamples: (ProjectImage & { prediction: string; confidence?: string })[]
  architectureFigure?: ProjectImage
  architecture?: {
    flow: ArchitectureNode[]
    services: ArchitectureNode[]
  }
  featured: boolean
  status: string
  artwork: 'vision' | 'field' | 'signal' | 'language' | 'regression' | 'binary' | 'network'
  workflow: string[]
  sections: { title: string; text: string }[]
}

// TODO: Override each empty URL with the verified link in its project entry.
// Add image files under public/images/projects and reference them with /images/projects/... paths.
// Populate modelMetrics, evaluationFigures and inferenceExamples with verified results only.
const pendingAssets = {
  githubUrl: '', liveDemoUrl: '', notebookUrl: '', videoDemoUrl: '', documentationUrl: '',
  screenshots: [], achievements: [], modelMetrics: [], evaluationFigures: [], inferenceExamples: [],
}

const priceReports = profile.github + '/PRICE-PILOT/blob/b173e7bfb767bec92d2789f69ff2c2330961fd69/reports/'
const plantNotebook = profile.github + '/PLANT_DISEASE/blob/b240f5ea6b4e9ea6daa8f9c9bd32a495564b8396/Plant_Diseases.ipynb'
const augmentedNotebook = profile.github + '/MACHINE_LEARNING_MODELS/blob/13c01c7c5456e809145c107b92d2bf7c007e5d0b/Plant_Diseases.ipynb'

export const projects: Project[] = [
  {
    ...pendingAssets,
    id: 'price-pilot', slug: 'price-pilot',
    title: 'PRICE-PILOT', subtitle: 'Explainable Machine Learning for Used-Car Valuation', category: 'Machine Learning · Predictive Analytics',
    filters: ['Machine Learning', 'Data Analytics'],
    description: 'Estimate Indian used-car listing prices with a Random Forest and see how each input affects the valuation through Tree SHAP.',
    detailedDescription: 'PRICE-PILOT connects a valuation model to a full web application. Visitors can get an estimate, export a PDF, compare vehicles and explore historical market analytics. Account holders can save vehicles and revisit their valuation history.',
    technologies: ['Python', 'Scikit-learn', 'SHAP', 'FastAPI', 'React', 'Pandas', 'NumPy', 'Random Forest', 'Supabase', 'PostgreSQL', 'Vercel'],
    highlights: ['R² 0.910', 'MAE ₹1,05,559', '2,284 held-out listings'],
    highlightScope: 'Separate Colab experiment',
    githubUrl: profile.github + '/PRICE-PILOT',
    liveDemoUrl: 'https://price-pilot-2.vercel.app/app',
    documentationUrl: priceReports + 'PRICE_PILOT_COMPLETE_ML_REPORT.pdf',
    notebookUrl: 'https://colab.research.google.com/github/Divyansh-114/PRICE-PILOT/blob/main/notebooks/price_model_experiment.ipynb',
    featured: true, status: 'Live · Guest access', artwork: 'signal',
    thumbnail: { src: '/images/projects/price-pilot/valuation-shap.webp', alt: 'PRICE-PILOT valuation with a rupee estimate and a Tree SHAP feature breakdown', width: 1080, height: 750 },
    workflow: ['Vehicle details', 'Original feature preprocessing', 'Random Forest valuation', 'Tree SHAP explanation'],
    architecture: {
      flow: [
        { title: 'React on Vercel', detail: 'Guests enter vehicle specifications and receive an estimate and a feature breakdown.' },
        { title: 'FastAPI on Vercel', detail: 'Same-origin Python functions validate requests, manage sessions and generate PDFs.' },
        { title: 'Random Forest and SHAP', detail: 'The checksum-verified original model estimates listing prices. Tree SHAP explains the estimate relative to its baseline.' },
      ],
      services: [
        { title: 'Supabase PostgreSQL', detail: 'User-scoped persistence for accounts, saved vehicles, comparisons and history.' },
        { title: 'GitHub Actions', detail: 'Migration, backend, frontend and browser checks run before production promotion.' },
      ],
    },
    modelMetrics: [
      { label: 'Validation-selected model', value: 'Random Forest' },
      { label: 'Held-out R²', value: '0.910' },
      { label: 'Held-out MAE', value: '₹1,05,559' },
      { label: 'Held-out listings', value: '2,284' },
      { label: 'Candidates evaluated', value: '10' },
    ],
    evaluation: {
      title: 'Colab model comparison',
      protocol: 'The experiment used grouped training, validation, calibration and test splits. Validation MAE selected the candidate before the 2,284 test rows were scored. The original Random Forest serves live valuations.',
      sourceUrl: priceReports + 'MODEL_METRICS.csv',
      comparison: [
        { model: 'Random Forest', validationMae: 104789, testMae: 105559, testR2: 0.910, selected: true },
        { model: 'Extra Trees', validationMae: 105271, testMae: 97921, testR2: 0.935 },
        { model: 'Histogram boosting', validationMae: 106871, testMae: 101158, testR2: 0.921 },
      ],
    },
    screenshots: [
      { src: '/images/projects/price-pilot/dashboard.webp', alt: 'Live PRICE-PILOT guest dashboard with vehicle valuation fields and a historical market chart', caption: 'Guest dashboard and historical market snapshot.', width: 1080, height: 750 },
      { src: '/images/projects/price-pilot/valuation-shap.webp', alt: 'Sample Creta valuation with Tree SHAP contributions and a Download PDF button', caption: 'A sample valuation with feature contributions and PDF export.', width: 1080, height: 750 },
      { src: '/images/projects/price-pilot/market-analytics.webp', alt: 'Live market insights with historical CarDekho vehicle counts, filters, and price and fuel charts', caption: 'Market analytics use archived CarDekho listings.', width: 1080, height: 750 },
      { src: '/images/projects/price-pilot/model-intelligence.webp', alt: 'Research dashboard with ten regression candidates and held-out results for the three shortlisted models', caption: 'The research dashboard separates candidate scores from the active model.', width: 1080, height: 750 },
    ],
    sections: [
      { title: 'Business problem', text: 'Buyers comparing used cars need a reference price and an explanation of the factors behind it. The estimate uses historical advertised prices in INR and can be compared with a seller’s asking price.' },
      { title: 'Dataset overview', text: 'The archived Indian CarDekho dataset contains 15,411 listings across 32 brands and 120 model labels. The available target is an advertised price. The archive supplies neither transaction dates nor confirmed sale outcomes.' },
      { title: 'Data cleaning', text: 'The Colab cohort retained 15,240 rows after removing 167 duplicate business rows and four electric listings. Invalid zero-seat values were treated as missing. Matching input configurations were grouped before splitting to limit train-to-test leakage.' },
      { title: 'Exploratory data analysis', text: 'The median advertised price was ₹5,56,000. The audit flagged 1,386 prices beyond the 1.5× IQR fences. Those rows stayed in the study so the evaluation could expose error in expensive and rare segments.' },
      { title: 'Feature engineering', text: 'The experiment used model and vehicle specifications, log-transformed distance, grouped rare model labels and fitted preprocessing inside the training folds. The live estimator uses its preserved feature encoding and input order.' },
      { title: 'Model selection', text: 'Ten regressors covered linear baselines, individual trees, tree ensembles, histogram boosting and an MLP. Grouped cross-validation informed tuning. Among candidates within the stated artifact and latency budgets, Random Forest had the lowest validation MAE.' },
      { title: 'Evaluation metrics', text: 'R² measures explained variance and MAE expresses average error in rupees. Extra Trees had the smallest final test MAE among the shortlisted models, while Random Forest had already been selected on validation. The ranking change exposes sensitivity to the holdout.' },
      { title: 'Explainable AI with Tree SHAP', text: 'The live result shows how vehicle inputs moved the estimate up or down from the model baseline. The PDF includes the submitted specifications and feature breakdown. The contributions describe how the model behaves.' },
      { title: 'Backend and API integration', text: 'FastAPI serves valuation, explanations and report export to the React app under the same origin. Guests can compare vehicles and use calculators. Signed-in users can also use the buying assistant and authorized account tools.' },
      { title: 'Database architecture', text: 'Supabase PostgreSQL stores accounts, saved vehicles, comparisons and prediction history. HTTP-only sessions and user-scoped queries keep access tied to the signed-in account.' },
      { title: 'Deployment', text: 'Vercel serves the static React frontend and Python functions. Release checks cover migrations, API flows, guest valuations, browser interactions and downloads before promotion.' },
      { title: 'Challenges and solutions', text: 'The original serialized model depended on a specific notebook feature order. The release reconstructed that preprocessing and verified the artifact checksum. The separate Colab study used grouped splits to address repeated input configurations.' },
      { title: 'Model limitations', text: 'Listing prices are proxies for completed sales. Sparse electric and premium segments limit what the archival experiment can establish. Independent completed-sale accuracy for the original deployed artifact is still unverified, and prediction intervals are research only.' },
      { title: 'Future improvements', text: 'Evaluate both artifacts on authorized, dated completed-sale records. Compare error and coverage by segment, then benchmark candidate serving behavior in a preview deployment.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'agrisense', slug: 'agrisense',
    title: 'AGRISENSE', subtitle: 'AI-Powered Agricultural Decision Support Platform', category: 'Applied AI · Agriculture',
    filters: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Data Analytics'],
    description: 'Compare crops against reference records, screen leaf photos with an ONNX classifier, and explore local forecasts and dated mandi prices.',
    detailedDescription: 'AGRISENSE gives Indian users one dashboard for crop comparison, leaf screening and agricultural information. The public Vercel deployment works without an account and connects each view to a named model, dataset or data provider.',
    technologies: ['React', 'Node.js', 'ONNX Runtime', 'MobileNetV3', 'MiniLM', 'Sharp', 'Recharts', 'Tailwind CSS', 'Vercel'],
    highlights: ['22 crop labels', '15 leaf classes', '7-day forecasts'],
    highlightScope: 'Live application scope',
    githubUrl: profile.github + '/AGRISENSE',
    liveDemoUrl: 'https://agrisense-two-fawn.vercel.app/',
    documentationUrl: profile.github + '/AGRISENSE/blob/1d8e4e57278cf58c107c3c64cef6bbcce311341c/docs/VERIFICATION.md',
    achievements: ['Top 50 · Smart India Hackathon 2026 internal college selection', 'Grand Finalist · College Tech Expo'],
    featured: true, status: 'Live · Guest access', artwork: 'field',
    thumbnail: { src: '/images/projects/agrisense/weather.webp', alt: 'AGRISENSE dashboard showing Kanpur weather and a seven-day forecast', width: 1080, height: 750 },
    workflow: ['Soil readings or leaf photo', 'Same-origin API', 'Reference lookup or ONNX inference', 'Dashboard results'],
    architecture: {
      flow: [
        { title: 'React dashboard', detail: 'Crop and leaf forms, weather, market prices and advisory links.' },
        { title: 'Node.js API on Vercel', detail: 'Validates submissions and dispatches requests to inference, reference data or external providers.' },
        { title: 'CPU inference and data', detail: 'Sharp prepares images, ONNX Runtime runs the published models, and a dataset lookup compares crop inputs.' },
      ],
      services: [
        { title: 'Live provider feeds', detail: 'Open-Meteo, AGMARKNET via Mandi API, Google News and optional public ThingSpeak channels.' },
        { title: 'Local preferences', detail: 'The browser stores selected city, theme and preferences without an account.' },
      ],
    },
    screenshots: [
      { src: '/images/projects/agrisense/weather.webp', alt: 'AGRISENSE weather view for Kanpur with seven daily forecasts and a precipitation chart', caption: 'Open-Meteo weather forecast for Kanpur.', width: 1080, height: 750 },
      { src: '/images/projects/agrisense/market.webp', alt: 'AGRISENSE market filters, wheat price history and dated market records for Uttar Pradesh', caption: 'Available mandi prices in rupees per quintal with arrival dates.', width: 1080, height: 750 },
    ],
    sections: [
      { title: 'Problem statement', text: 'Crop reference data, weather forecasts, market prices and leaf screening are spread across different tools. The project brings them into one interface for everyday comparison and exploration.' },
      { title: 'Proposed solution', text: 'The dashboard combines a soil-input form, a leaf upload flow, provider data and advisory links, with separate explanations of what each result represents.' },
      { title: 'Data sources', text: 'Crop comparisons use Atharva Ingle’s public Crop Recommendation Dataset. Market quotes come from AGMARKNET through Mandi API. Open-Meteo provides weather estimates, and published government references supply selected fertilizer prices and scheme links.' },
      { title: 'Crop comparison pipeline', text: 'The service scales differences in seven inputs by the observed dataset ranges and finds the 15 closest rows among 2,200 reference observations. The leading crop is the most frequent label in that neighborhood. The dataset contains 22 crop labels.' },
      { title: 'Disease classification pipeline', text: 'Sharp validates and normalizes images. The public imaflower PlantVillage MobileNetV3 ONNX model scores 15 tomato, potato and bell pepper classes. The API returns up to three class scores for review.' },
      { title: 'API integrations and advisory', text: 'Open-Meteo returns seven forecast dates. The market view shows the latest dated records available from its five-state feed. MiniLM matches supported questions to app tools, provider data and official agricultural schemes.' },
      { title: 'User interface', text: 'Responsive views provide crop comparisons, image previews and charts. The dashboard supports light and dark modes, selected Hindi translations and a preferred city saved in the browser.' },
      { title: 'Technical challenges', text: 'The original frontend prototype used mock data. The public release handles provider gaps, labels timestamps and uses pinned model files with checksum verification. An optional public ThingSpeak channel can demonstrate sensor integration.' },
      { title: 'Personal contributions', text: 'I built the original React dashboard and navigation, including the crop recommendation and leaf screening interfaces. The live release connects those workflows to public data and published models. AGRISENSE’s competition results belong to the team.' },
      { title: 'Limitations', text: 'Crop matches describe the reference dataset and cannot predict local yield. Leaf scores are uncalibrated and field diagnosis needs expert review. The public sensor example is a published test channel. Market coverage and weather estimates depend on the providers.' },
      { title: 'Future scope', text: 'Evaluate leaf screening on field images, improve localization and validate recommendations with region-specific data. Farm hardware validation would require an authorized channel and documented sensors.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'plant-disease', slug: 'plant-disease-detection',
    title: 'Plant Disease Classification', subtitle: 'Deep Learning-Based Multiclass Image Classification', category: 'Computer Vision',
    filters: ['Computer Vision', 'Deep Learning'],
    description: 'Classify 38 PlantVillage categories using a frozen MobileNetV2 backbone and evaluate two notebook runs on stratified image splits.',
    detailedDescription: 'The TensorFlow and Keras notebooks use transfer learning to classify healthy and diseased leaf images. The dedicated project repository contains a baseline, while the linked experiments repository records a separate run with training augmentation.',
    technologies: ['TensorFlow', 'Keras', 'MobileNetV2', 'Python', 'Transfer Learning', 'NumPy', 'Matplotlib', 'Google Colab'],
    highlights: ['95.56% baseline test accuracy', '54,305 images', '38 categories'],
    highlightScope: 'PlantVillage notebook evaluation',
    githubUrl: profile.github + '/PLANT_DISEASE',
    notebookUrl: plantNotebook,
    documentationUrl: profile.github + '/PLANT_DISEASE#readme',
    featured: true, status: 'Notebook project', artwork: 'vision',
    workflow: ['RGB leaf image', '224 × 224 resizing', 'Frozen MobileNetV2 and dense layers', '38-class softmax'],
    modelMetrics: [
      { label: 'Baseline training accuracy · epoch 6', value: '99.19%' },
      { label: 'Baseline validation accuracy · epoch 6', value: '95.41%' },
      { label: 'Baseline held-out test accuracy', value: '95.56%' },
      { label: 'Augmentation run test accuracy', value: '70.12%', sourceUrl: augmentedNotebook },
      { label: 'PlantVillage images', value: '54,305' },
      { label: 'Held-out images per run', value: '5,431' },
    ],
    evaluation: {
      title: 'PlantVillage notebook results',
      protocol: 'The baseline restored the weights from epoch 6, which had the lowest validation loss. Its held-out accuracy was 95.56%. The separate run changed both image augmentation and the Adam learning rate and reached 70.12% on its test split. These results apply to the notebook datasets.',
      sourceUrl: plantNotebook,
    },
    evaluationFigures: [
      { src: '/images/projects/plant-disease/baseline-accuracy.webp', alt: 'Baseline notebook chart with training and validation accuracy over ten epochs', caption: 'Baseline accuracy by epoch. The saved run restored weights from epoch 6.', width: 950, height: 575 },
      { src: '/images/projects/plant-disease/augmented-accuracy.webp', alt: 'Augmentation run chart showing training accuracy increasing to 87% while validation accuracy reaches 70.31%', caption: 'Accuracy in the separate augmentation run with Adam at 0.01.', width: 950, height: 575 },
    ],
    sections: [
      { title: 'Dataset and preprocessing', text: 'Both notebooks load 54,305 color images from PlantVillage, sort the 38 folder labels and decode RGB images at 224 × 224. Stratified 80/10/10 splits yielded 43,444 training, 5,430 validation and 5,431 test images per run.' },
      { title: 'Image augmentation', text: 'The augmented notebook applies random horizontal flips, rotation and zoom only to the training pipeline. The baseline uses resized images without augmentation and uses a lower Adam learning rate, so the runs cannot isolate the effect of augmentation.' },
      { title: 'Model architecture and transfer learning', text: 'Both notebooks freeze an ImageNet-pretrained MobileNetV2 convolutional base. A flatten layer feeds four ReLU dense layers with batch normalization, followed by a 38-unit softmax classifier.' },
      { title: 'Training and regularization', text: 'The notebooks train with sparse categorical cross-entropy, batch size 64 and up to ten epochs. Early stopping monitors validation loss and restores the best weights. Dropout was considered in comments and can be evaluated in a future run.' },
      { title: 'Evaluation methodology', text: 'Training and validation accuracy come from the selected epoch in the saved Keras history. The notebooks call model.evaluate on test_ds after restoring weights. Next steps for error analysis include checking per-class recall and visually reviewing misclassified leaves.' },
      { title: 'Real-world limitations', text: 'PlantVillage photos differ from field images in lighting and backgrounds. The notebooks resize training and evaluation batches, while the sample upload cell separately applies MobileNetV2 preprocessing. Consistent preprocessing and a field-image split are needed before using the notebook as a field classifier.' },
      { title: 'Future improvements', text: 'Align preprocessing across training, testing and upload inference. Compare controlled augmentation runs and publish a confusion matrix, macro F1, precision and recall on a verified held-out set.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'sentiment-analysis', slug: 'sentiment-analysis',
    title: 'IMDb Sentiment Analysis', category: 'Natural Language Processing',
    filters: ['NLP', 'Deep Learning'],
    description: 'A recurrent neural network that classifies movie review sentiment through a Streamlit interface.',
    detailedDescription: 'This project uses tokenized IMDb movie reviews to train a recurrent model for sentiment classification. A Streamlit interface connects review input to the trained prediction pipeline.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'Simple RNN', 'Word Embeddings', 'Streamlit'],
    highlights: ['Word embeddings', 'Simple RNN'],
    featured: false, status: 'Project', artwork: 'language',
    workflow: ['Movie review', 'Tokenization', 'Embedding and Simple RNN', 'Sentiment prediction'],
    sections: [
      { title: 'Problem & objective', text: 'Movie reviews express positive and negative opinions in many forms. The objective is to classify sentiment from the sequence of words in a review.' },
      { title: 'Text preprocessing', text: 'Tokenization converts raw review text to numeric sequences. An embedding layer represents tokens in a trainable vector space for the recurrent model.' },
      { title: 'Training & inference', text: 'A Simple RNN accumulates information across the embedded sequence to predict sentiment. The Streamlit application uses the same preprocessing flow when accepting new review text.' },
      { title: 'Evaluation & next steps', text: 'Held-out reviews and examples with negation, mixed sentiment or unusual length help assess errors. Comparing with an LSTM or a simpler baseline would show which cases benefit from recurrent modeling.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'student-performance', slug: 'student-performance',
    title: 'Student Performance Prediction', category: 'Machine Learning',
    filters: ['Machine Learning', 'Data Analytics'],
    description: 'An end-to-end regression pipeline for estimating academic performance from relevant inputs.',
    detailedDescription: 'This application connects data ingestion, feature transformation, regression model training and a Flask prediction workflow for student performance.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Flask', 'Regression Models'],
    highlights: ['Feature pipeline', 'Flask application'],
    featured: false, status: 'Project', artwork: 'regression',
    workflow: ['Input data', 'Feature transformation', 'Regression model', 'Flask prediction'],
    sections: [
      { title: 'Problem & objective', text: 'The project explores how input characteristics relate to an academic performance target and packages the resulting prediction workflow into an application.' },
      { title: 'Data & model pipeline', text: 'Data ingestion is followed by transformation and feature preprocessing. Regression models learn the relationship between the resulting features and the target.' },
      { title: 'Evaluation & delivery', text: 'Evaluation on held-out data estimates how well the model generalizes. The Flask application submits new inputs to the prediction pipeline, where the same transformations need to run at inference time.' },
      { title: 'Development challenges & next steps', text: 'A useful next step is checking for target leakage and comparing prediction error across relevant groups before considering real education decisions.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'dogs-vs-cats', slug: 'dogs-vs-cats',
    title: 'Dogs vs. Cats Classification', category: 'Computer Vision',
    filters: ['Computer Vision', 'Deep Learning'],
    description: 'A convolutional neural network that distinguishes dog and cat images.',
    detailedDescription: 'This binary image classification project uses a convolutional neural network and experiments with regularization and augmentation to improve generalization.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Batch Normalization', 'Dropout', 'Data Augmentation'],
    highlights: ['Binary classification', 'CNN regularization'],
    featured: false, status: 'Project', artwork: 'binary',
    workflow: ['Image input', 'Preprocessing', 'CNN feature extraction', 'Binary class'],
    sections: [
      { title: 'Problem & objective', text: 'Distinguish between photos of cats and dogs while handling variations in pose, background, framing and lighting.' },
      { title: 'Architecture & methodology', text: 'Image preprocessing prepares consistent inputs. Convolutional layers extract spatial features that the final classifier uses to distinguish two classes.' },
      { title: 'Training challenges', text: 'Augmentation varies the examples seen during training, dropout regularizes the model and batch normalization helps stabilize intermediate activations. Validation trends can guide changes when training and validation behavior diverge.' },
      { title: 'Evaluation & next steps', text: 'Review the types of images the classifier gets wrong and compare training settings with a consistent validation split before choosing an optimized model.' },
    ],
  },
  {
    ...pendingAssets,
    id: 'churn-prediction', slug: 'churn-prediction',
    title: 'Customer Churn Prediction', category: 'Predictive Analytics',
    filters: ['Deep Learning', 'Machine Learning'],
    description: 'An artificial neural network project focused on predicting customer churn.',
    detailedDescription: 'This project predicts customer churn with a TensorFlow model trained on the repository’s Churn_Modelling.csv data. A Streamlit interface reuses the preprocessing artifacts to generate predictions from new customer inputs.',
    technologies: ['TensorFlow', 'Keras', 'Pandas', 'Scikit-learn', 'Streamlit', 'Artificial Neural Networks'],
    highlights: ['Binary classification', 'Streamlit inference'],
    githubUrl: profile.github + '/CHURN-PREDICTION-USING-ANN',
    featured: false, status: 'Project', artwork: 'network',
    workflow: ['Customer features', 'Encode and scale', 'Dense neural network', 'Churn probability'],
    sections: [
      { title: 'Problem & objective', text: 'Predicting churn is a classification problem motivated by the need to understand attrition risk in a customer base.' },
      { title: 'Data & preprocessing', text: 'The source notebook uses label encoding for gender and one-hot encoding for geography. It reserves 20% for testing and fits a StandardScaler on the training features, then applies the scaler to the test data.' },
      { title: 'Model architecture', text: 'The Keras Sequential model uses two ReLU dense layers with 64 and 32 units, followed by a one-unit sigmoid output. It trains with binary cross-entropy and uses early stopping on validation loss.' },
      { title: 'Application', text: 'The Streamlit app loads the trained model and saved encoders and scaler. It transforms inputs into the expected feature representation before predicting churn.' },
      { title: 'Evaluation & next steps', text: 'Precision and recall can help assess the trade-offs of using churn predictions to guide outreach. A baseline and a check for class imbalance would put these measures in context.' },
    ],
  },
]
