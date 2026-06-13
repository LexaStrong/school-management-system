import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as financeController from '../controllers/finance.controller';

const router = Router();

router.get('/payments', authenticate, authorize('admin', 'accountant'), financeController.getPayments);
router.post('/payments', authenticate, authorize('admin', 'accountant'), financeController.createPayment);

router.get('/fee-structures', authenticate, authorize('admin', 'accountant'), financeController.getFeeStructures);
router.post('/fee-structures', authenticate, authorize('admin'), financeController.createFeeStructure);

router.get('/expenses', authenticate, authorize('admin', 'accountant'), financeController.getExpenses);
router.post('/expenses', authenticate, authorize('admin', 'accountant'), financeController.createExpense);

// Webhook for Mobile Money Payment gateway (e.g., Paystack/Hubtel)
router.post('/webhook/momo', async (req, res) => {
  // In a real implementation, you verify the webhook signature here
  const { event, data } = req.body;
  if (event === 'charge.success') {
    // Process successful payment
    console.log('Payment successful for ref:', data.reference);
    // await prisma.payment.update({ ... status: 'completed' })
  }
  res.status(200).send('OK');
});

export { router as financeRouter };
