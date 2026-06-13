import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save, User, MapPin, Phone, Heart, Shield, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import toast from 'react-hot-toast';
import { clsx } from 'clsx';
import api from '../../services/api';

const enrollSchema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  dateOfBirth: z.string().min(1, 'Required'),
  gender: z.string().min(1, 'Required'),
  address: z.string().min(2, 'Required'),
  city: z.string().min(2, 'Required'),
  region: z.string().min(1, 'Required'),
  nationality: z.string().min(1, 'Required'),
  bloodGroup: z.string().optional(),
  medicalConditions: z.string().optional(),
  emergencyContactName: z.string().min(2, 'Required'),
  emergencyContactPhone: z.string().min(10, 'Valid phone required'),
  classId: z.string().min(1, 'Select a class'),
  guardianFirstName: z.string().min(2, 'Required'),
  guardianLastName: z.string().min(2, 'Required'),
  guardianEmail: z.string().email('Valid email required'),
  guardianPhone: z.string().min(10, 'Valid phone required'),
  guardianRelationship: z.string().min(1, 'Required'),
  guardianOccupation: z.string().optional(),
});

type EnrollForm = z.infer<typeof enrollSchema>;

const steps = [
  { id: 1, title: 'Personal Info', icon: <User className="w-4 h-4" /> },
  { id: 2, title: 'Address & Medical', icon: <MapPin className="w-4 h-4" /> },
  { id: 3, title: 'Guardian Details', icon: <Shield className="w-4 h-4" /> },
  { id: 4, title: 'Review & Submit', icon: <Heart className="w-4 h-4" /> },
];

const ghanaRegions = [
  'Greater Accra', 'Ashanti', 'Central', 'Western', 'Eastern', 'Northern',
  'Volta', 'Upper East', 'Upper West', 'Bono', 'Bono East', 'Ahafo',
  'Western North', 'Oti', 'Savannah', 'North East',
];



const EnrollmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [classes, setClasses] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get('/academics/classes');
        setClasses(res.data.data);
      } catch (error) {
        toast.error('Failed to load classes');
      }
    };
    fetchClasses();
  }, []);

  const { register, handleSubmit, formState: { errors }, watch, trigger } = useForm<EnrollForm>({
    resolver: zodResolver(enrollSchema),
    defaultValues: { nationality: 'Ghanaian' },
  });

  const formValues = watch();

  const nextStep = async () => {
    let fieldsToValidate: (keyof EnrollForm)[] = [];
    if (currentStep === 1) fieldsToValidate = ['firstName', 'lastName', 'dateOfBirth', 'gender', 'classId', 'nationality'];
    if (currentStep === 2) fieldsToValidate = ['address', 'city', 'region', 'emergencyContactName', 'emergencyContactPhone'];
    if (currentStep === 3) fieldsToValidate = ['guardianFirstName', 'guardianLastName', 'guardianEmail', 'guardianPhone', 'guardianRelationship'];
    const valid = await trigger(fieldsToValidate);
    if (valid) setCurrentStep((s) => Math.min(s + 1, 4));
  };

  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: EnrollForm) => {
    setIsSubmitting(true);
    try {
      await api.post('/students', data);
      toast.success('Student enrolled successfully!');
      navigate('/students');
    } catch (error) {
      toast.error('Failed to enroll student');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 page-enter">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/students')} className="p-2 rounded-xl hover:bg-surface-100 text-surface-500 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Enroll New Student</h1>
          <p className="text-surface-500 mt-0.5">Complete all steps to register a student</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <React.Fragment key={step.id}>
            <button
              onClick={() => step.id < currentStep && setCurrentStep(step.id)}
              className={clsx(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                currentStep === step.id
                  ? 'bg-primary-600 text-white shadow-glow'
                  : step.id < currentStep
                  ? 'bg-success-100 text-success-700 cursor-pointer hover:bg-success-200'
                  : 'bg-surface-100 text-surface-400'
              )}
            >
              <span className={clsx(
                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                currentStep === step.id ? 'bg-white/20' : step.id < currentStep ? 'bg-success-500 text-white' : 'bg-surface-200'
              )}>
                {step.id < currentStep ? '✓' : step.id}
              </span>
              <span className="hidden sm:inline">{step.title}</span>
            </button>
            {i < steps.length - 1 && (
              <div className={clsx('flex-1 h-0.5 rounded-full', step.id < currentStep ? 'bg-success-500' : 'bg-surface-200')} />
            )}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1: Personal Info */}
        {currentStep === 1 && (
          <Card className="animate-slide-up">
            <h3 className="text-lg font-semibold font-display text-surface-900 mb-6">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Photo upload */}
              <div className="md:col-span-2 flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-surface-100 border-2 border-dashed border-surface-300 flex items-center justify-center overflow-hidden">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-8 h-8 text-surface-400" />
                    )}
                  </div>
                  <input type="file" accept="image/*" onChange={handlePhotoChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                </div>
                <div>
                  <p className="text-sm font-medium text-surface-700">Student Photo</p>
                  <p className="text-xs text-surface-400 mt-0.5">Click to upload passport photo (JPG, PNG, max 2MB)</p>
                </div>
              </div>

              <Input label="First Name" placeholder="e.g. Kwame" error={errors.firstName?.message} {...register('firstName')} />
              <Input label="Last Name" placeholder="e.g. Asante" error={errors.lastName?.message} {...register('lastName')} />
              <Input label="Date of Birth" type="date" error={errors.dateOfBirth?.message} {...register('dateOfBirth')} />
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Gender</label>
                <select {...register('gender')} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500">
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && <p className="text-sm text-danger-500">{errors.gender.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Assign to Class</label>
                <select {...register('classId')} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500">
                  <option value="">Select a class</option>
                  {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {errors.classId && <p className="text-sm text-danger-500">{errors.classId.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Nationality</label>
                <select {...register('nationality')} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500">
                  <option value="Ghanaian">Ghanaian</option>
                  <option value="Nigerian">Nigerian</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </Card>
        )}

        {/* Step 2: Address & Medical */}
        {currentStep === 2 && (
          <Card className="animate-slide-up">
            <h3 className="text-lg font-semibold font-display text-surface-900 mb-6">Address & Medical Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <Input label="Street Address" placeholder="e.g. 14 Independence Ave" error={errors.address?.message} leftIcon={<MapPin className="w-4 h-4" />} {...register('address')} />
              </div>
              <Input label="City / Town" placeholder="e.g. Accra" error={errors.city?.message} {...register('city')} />
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Region</label>
                <select {...register('region')} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500">
                  <option value="">Select region</option>
                  {ghanaRegions.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                {errors.region && <p className="text-sm text-danger-500">{errors.region.message}</p>}
              </div>
              <div className="md:col-span-2 border-t border-surface-200 pt-5 mt-2">
                <h4 className="text-sm font-semibold text-surface-700 mb-4 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-danger-500" /> Medical Information
                </h4>
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Blood Group</label>
                <select {...register('bloodGroup')} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500">
                  <option value="">Select</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Medical Conditions</label>
                <textarea {...register('medicalConditions')} placeholder="Allergies, chronic conditions, etc." rows={3} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 resize-none" />
              </div>
              <div className="md:col-span-2 border-t border-surface-200 pt-5 mt-2">
                <h4 className="text-sm font-semibold text-surface-700 mb-4 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-warning-500" /> Emergency Contact
                </h4>
              </div>
              <Input label="Contact Name" placeholder="Full name" error={errors.emergencyContactName?.message} {...register('emergencyContactName')} />
              <Input label="Contact Phone" placeholder="+233 XX XXX XXXX" error={errors.emergencyContactPhone?.message} leftIcon={<Phone className="w-4 h-4" />} {...register('emergencyContactPhone')} />
            </div>
          </Card>
        )}

        {/* Step 3: Guardian */}
        {currentStep === 3 && (
          <Card className="animate-slide-up">
            <h3 className="text-lg font-semibold font-display text-surface-900 mb-6">Guardian / Parent Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input label="Guardian First Name" placeholder="e.g. Ama" error={errors.guardianFirstName?.message} {...register('guardianFirstName')} />
              <Input label="Guardian Last Name" placeholder="e.g. Darko" error={errors.guardianLastName?.message} {...register('guardianLastName')} />
              <Input label="Email Address" type="email" placeholder="guardian@email.com" error={errors.guardianEmail?.message} {...register('guardianEmail')} />
              <Input label="Phone Number" type="tel" placeholder="+233 XX XXX XXXX" error={errors.guardianPhone?.message} leftIcon={<Phone className="w-4 h-4" />} {...register('guardianPhone')} />
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Relationship</label>
                <select {...register('guardianRelationship')} className="block w-full rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500">
                  <option value="">Select</option>
                  <option value="father">Father</option>
                  <option value="mother">Mother</option>
                  <option value="guardian">Guardian</option>
                  <option value="other">Other</option>
                </select>
                {errors.guardianRelationship && <p className="text-sm text-danger-500">{errors.guardianRelationship.message}</p>}
              </div>
              <Input label="Occupation" placeholder="e.g. Teacher, Trader" {...register('guardianOccupation')} />
            </div>
          </Card>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <Card className="animate-slide-up">
            <h3 className="text-lg font-semibold font-display text-surface-900 mb-6">Review & Confirm</h3>
            <div className="space-y-6">
              {/* Student summary */}
              <div className="rounded-xl bg-surface-50 border border-surface-200 p-5">
                <h4 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3">Student</h4>
                <div className="flex items-center gap-4">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Photo" className="w-16 h-16 rounded-xl object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-500" />
                    </div>
                  )}
                  <div>
                    <p className="text-lg font-semibold text-surface-900">{formValues.firstName} {formValues.lastName}</p>
                    <p className="text-sm text-surface-500">{formValues.gender} · Born {formValues.dateOfBirth} · {formValues.nationality}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-surface-50 border border-surface-200 p-5">
                  <h4 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3">Address</h4>
                  <p className="text-sm text-surface-700">{formValues.address}</p>
                  <p className="text-sm text-surface-500">{formValues.city}, {formValues.region}</p>
                </div>
                <div className="rounded-xl bg-surface-50 border border-surface-200 p-5">
                  <h4 className="text-sm font-semibold text-surface-500 uppercase tracking-wider mb-3">Guardian</h4>
                  <p className="text-sm text-surface-700">{formValues.guardianFirstName} {formValues.guardianLastName}</p>
                  <p className="text-sm text-surface-500">{formValues.guardianRelationship} · {formValues.guardianPhone}</p>
                </div>
              </div>

              <div className="rounded-xl bg-primary-50 border border-primary-200 p-4 flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary-500 text-white flex items-center justify-center text-xs mt-0.5">i</div>
                <div>
                  <p className="text-sm font-medium text-primary-800">Admission number will be auto-generated</p>
                  <p className="text-xs text-primary-600 mt-0.5">The student's login credentials will be sent to the guardian's email.</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-6">
          <Button type="button" variant="ghost" onClick={prevStep} disabled={currentStep === 1} leftIcon={<ChevronLeft className="w-4 h-4" />}>
            Previous
          </Button>
          {currentStep < 4 ? (
            <Button type="button" onClick={nextStep} rightIcon={<ChevronRight className="w-4 h-4" />}>
              Next Step
            </Button>
          ) : (
            <Button type="submit" rightIcon={<Save className="w-4 h-4" />} isLoading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? 'Enrolling...' : 'Enroll Student'}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EnrollmentPage;
