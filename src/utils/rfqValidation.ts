export interface RfqSubmissionInput {
  product: string;
  quantity: string;
  destinationCountry: string;
  buyerType: string;
  incoterm?: string;
  companyName: string;
  businessEmail: string;
  phone?: string;
  additionalRequirements?: string;
  spamAnswer: string;
  expectedSpamAnswer: number;
  honeypot?: string;
}

export interface RfqValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export type RfqStatus =
  | 'received'
  | 'sourcing_verification'
  | 'quotation_prepared'
  | 'completed';

export interface RfqRecord {
  referenceCode: string;
  product: string;
  quantity: string;
  destinationCountry: string;
  buyerType: string;
  incoterm: string;
  companyName: string;
  businessEmail: string;
  phone: string;
  additionalRequirements: string;
  status: RfqStatus;
  createdAt: string;
  updatedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateRfqInput(input: RfqSubmissionInput): RfqValidationResult {
  const errors: Record<string, string> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.form = 'Automated submission detected.';
    return { valid: false, errors };
  }

  if (!input.product || input.product.trim().length < 2) {
    errors.product = 'Please select or specify the required product.';
  }

  if (!input.quantity || input.quantity.trim().length < 2) {
    errors.quantity = 'Please enter or select your required quantity.';
  }

  if (!input.destinationCountry || input.destinationCountry.trim().length < 2) {
    errors.destinationCountry = 'Please specify the destination country or port.';
  }

  if (!input.buyerType || input.buyerType.trim().length < 2) {
    errors.buyerType = 'Please select your buyer classification.';
  }

  if (!input.companyName || input.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or trading name.';
  }

  const email = (input.businessEmail || '').trim();
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.businessEmail = 'Please provide a valid business email address.';
  }

  const parsedSpam = Number.parseInt((input.spamAnswer || '').trim(), 10);
  if (Number.isNaN(parsedSpam) || parsedSpam !== input.expectedSpamAnswer) {
    errors.spamAnswer = 'Please solve the verification check correctly.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateRfqReference(date: Date = new Date(), randomSeed?: number): string {
  const year = date.getUTCFullYear();
  const suffixNum =
    typeof randomSeed === 'number'
      ? Math.abs(Math.floor(randomSeed)) % 9000 + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `NX-${year}-${suffixNum}`;
}

export interface RfqStatusMeta {
  label: string;
  stepIndex: number;
  description: string;
}

export function formatRfqStatusStep(status: RfqStatus): RfqStatusMeta {
  switch (status) {
    case 'received':
      return {
        label: 'Enquiry Received',
        stepIndex: 1,
        description:
          'Your RFQ has been logged by the NANDII EXIM trade desk in Sangli and assigned for initial specification review.',
      };
    case 'sourcing_verification':
      return {
        label: 'Sourcing & Batch Verification',
        stepIndex: 2,
        description:
          'Our sourcing team is verifying batch availability, moisture/grade parameters, and packaging terms with qualified suppliers.',
      };
    case 'quotation_prepared':
      return {
        label: 'Commercial Quotation Prepared',
        stepIndex: 3,
        description:
          'FOB/CIF pricing, indicative lead time, and documentation checklist are prepared for transmission to your business email.',
      };
    case 'completed':
      return {
        label: 'Quotation Dispatched',
        stepIndex: 4,
        description:
          'Commercial quotation and sample/inspection options have been dispatched. Contact info@nandiiexim.com for adjustments.',
      };
  }
}
