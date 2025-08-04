import { Request, Response } from 'express';
import { Bet, bets } from '../models/Bet';
import { v4 as uuidv4 } from 'uuid';

export const getAllBets = (req: Request, res: Response) => {
  res.json(bets);
};

export const getBetById = (req: Request, res: Response) => {
  const { id } = req.params;
  const bet = bets.find(b => b.id === id);
  
  if (!bet) {
    return res.status(404).json({ message: 'Bet not found' });
  }
  
  res.json(bet);
};

export const createBet = (req: Request, res: Response) => {
  const { title, description, amount, odds } = req.body;
  
  if (!title || !description || !amount || !odds) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  
  const newBet: Bet = {
    id: uuidv4(),
    title,
    description,
    amount: parseFloat(amount),
    odds: parseFloat(odds),
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  bets.push(newBet);
  res.status(201).json(newBet);
};

export const updateBet = (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, amount, odds, status } = req.body;
  
  const betIndex = bets.findIndex(b => b.id === id);
  
  if (betIndex === -1) {
    return res.status(404).json({ message: 'Bet not found' });
  }
  
  bets[betIndex] = {
    ...bets[betIndex],
    title: title || bets[betIndex].title,
    description: description || bets[betIndex].description,
    amount: amount ? parseFloat(amount) : bets[betIndex].amount,
    odds: odds ? parseFloat(odds) : bets[betIndex].odds,
    status: status || bets[betIndex].status,
    updatedAt: new Date()
  };
  
  res.json(bets[betIndex]);
};

export const deleteBet = (req: Request, res: Response) => {
  const { id } = req.params;
  const betIndex = bets.findIndex(b => b.id === id);
  
  if (betIndex === -1) {
    return res.status(404).json({ message: 'Bet not found' });
  }
  
  const deletedBet = bets.splice(betIndex, 1)[0];
  res.json({ message: 'Bet deleted successfully', bet: deletedBet });
};