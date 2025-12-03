import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { loadDevelopers, saveDeveloper } from './store.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

function validateDeveloperPayload(payload) {
  const errors = [];
  const allowedRoles = ['frontend', 'backend', 'full-stack'];

  if (!payload.name || typeof payload.name !== 'string' || !payload.name.trim()) {
    errors.push('Name is required.');
  }

  if (!payload.role || typeof payload.role !== 'string' || !allowedRoles.includes(payload.role.toLowerCase())) {
    errors.push('Role must be one of Frontend, Backend, or Full-Stack.');
  }

  if (!payload.techStack || typeof payload.techStack !== 'string' || !payload.techStack.trim()) {
    errors.push('Tech stack is required.');
  }

  const experienceValue = Number(payload.experience);
  if (Number.isNaN(experienceValue) || experienceValue < 0) {
    errors.push('Experience must be a non-negative number.');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

app.get('/developers', async (req, res) => {
  try {
    const developers = await loadDevelopers({
      role: req.query.role,
      tech: req.query.tech
    });
    res.json(developers);
  } catch (error) {
    console.error('Failed to fetch developers', error);
    res.status(500).json({ message: 'Failed to fetch developers.' });
  }
});

app.post('/developers', async (req, res) => {
  const validation = validateDeveloperPayload(req.body ?? {});

  if (!validation.isValid) {
    return res.status(400).json({
      message: 'Validation failed.',
      errors: validation.errors
    });
  }

  const normalizedTechStack = req.body.techStack
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (!normalizedTechStack.length) {
    return res.status(400).json({
      message: 'Validation failed.',
      errors: ['Provide at least one technology in the tech stack.']
    });
  }

  try {
    const developer = await saveDeveloper({
      name: req.body.name,
      role: req.body.role.toLowerCase(),
      techStack: normalizedTechStack,
      experience: req.body.experience
    });

    res.status(201).json(developer);
  } catch (error) {
    console.error('Failed to save developer', error);
    res.status(500).json({ message: 'Failed to save developer.' });
  }
});

app.listen(PORT, () => {
  console.log(`Developer directory API running on port ${PORT}`);
  if (process.env.MONGO_URI) {
    console.log('Using MongoDB URI from environment.');
  } else {
    console.log('No MONGO_URI provided in environment; using built-in fallback.');
  }
});
