import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import DashboardLayout from '@/components/DashboardLayout';
import {
  Building,
  User,
  Mail,
  Phone,
  MapPin,
  Scissors,
  Sparkles,
  Heart,
  CheckCircle,
  ArrowLeft,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

interface ServiceCategory {
  id: string;
  name: string;
  icon: any;
}

interface VendorForm {
  shopname: string;
  ownerFirstName: string;
  ownerLastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  description: string;
  services: string[];
}

const VendorRegistrationPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState<VendorForm>({
    shopname: '',
    ownerFirstName: '',
    ownerLastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'DR Congo',
    description: '',
    services: []
  });
  const [loading, setLoading] = useState(false);

  const serviceCategories: ServiceCategory[] = [
    { id: 'hair', name: t('vendor.registrationPage.categories.hair'), icon: Scissors },
    { id: 'face', name: t('vendor.registrationPage.categories.face'), icon: Sparkles },
    { id: 'extras', name: t('vendor.registrationPage.categories.extras'), icon: Heart }
  ];

  const handleInputChange = (field: keyof VendorForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceToggle = (serviceId: string) => {
    setForm(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(id => id !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!form.shopname || !form.ownerFirstName || !form.ownerLastName || !form.email || !form.phone) {
      toast.error(t('vendor.registrationPage.toastRequiredFields'));
      return;
    }

    if (form.services.length === 0) {
      toast.error(t('vendor.registrationPage.toastSelectService'));
      return;
    }

    setLoading(true);

    try {
      // Simulate vendor registration
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Store vendor data (in a real app, this would be sent to the backend)
      const vendorData = {
        id: Date.now().toString(),
        shopname: form.shopname,
        owner: {
          firstName: form.ownerFirstName,
          lastName: form.ownerLastName,
          email: form.email,
          phone: form.phone
        },
        address: {
          street: form.street,
          city: form.city,
          state: form.state,
          zipCode: form.zipCode,
          country: form.country
        },
        description: form.description,
        services: form.services,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Store in session storage for demo purposes
      sessionStorage.setItem('pendingVendor', JSON.stringify(vendorData));

      toast.success(t('vendor.registrationPage.toastSuccess'));

      // Navigate to login or success page
      setTimeout(() => {
        navigate('/login');
      }, 1000);

    } catch (error) {
      console.error('Registration error:', error);
      toast.error(t('vendor.registrationPage.toastError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 text-[#4e342e] hover:text-[#3b2c26]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('vendor.registrationPage.back')}
          </Button>

          <h1 className="text-3xl font-serif font-bold text-[#4e342e] mb-4">
            {t('vendor.registrationPage.title')}
          </h1>
          <p className="text-lg text-[#6d4c41]">
            {t('vendor.registrationPage.subtitle')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Shop Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-[#4e342e] flex items-center gap-2">
                <Building className="w-5 h-5" />
                {t('vendor.registrationPage.shopInformation')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="shopname" className="text-[#4e342e] font-medium">
                  {t('vendor.registrationPage.shopName')}
                </Label>
                <Input
                  id="shopname"
                  value={form.shopname}
                  onChange={(e) => handleInputChange('shopname', e.target.value)}
                  placeholder={t('vendor.registrationPage.shopNamePlaceholder')}
                  className="border-[#4e342e] text-[#4e342e]"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-[#4e342e] font-medium">
                  {t('vendor.registrationPage.shopDescription')}
                </Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder={t('vendor.registrationPage.shopDescriptionPlaceholder')}
                  className="border-[#4e342e] text-[#4e342e]"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Owner Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-[#4e342e] flex items-center gap-2">
                <User className="w-5 h-5" />
                {t('vendor.registrationPage.ownerInformation')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ownerFirstName" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.firstName')}
                  </Label>
                  <Input
                    id="ownerFirstName"
                    value={form.ownerFirstName}
                    onChange={(e) => handleInputChange('ownerFirstName', e.target.value)}
                    placeholder={t('vendor.registrationPage.firstNamePlaceholder')}
                    className="border-[#4e342e] text-[#4e342e]"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="ownerLastName" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.lastName')}
                  </Label>
                  <Input
                    id="ownerLastName"
                    value={form.ownerLastName}
                    onChange={(e) => handleInputChange('ownerLastName', e.target.value)}
                    placeholder={t('vendor.registrationPage.lastNamePlaceholder')}
                    className="border-[#4e342e] text-[#4e342e]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.email')}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder={t('vendor.registrationPage.emailPlaceholder')}
                    className="border-[#4e342e] text-[#4e342e]"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.phone')}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+243 123 456 789"
                    className="border-[#4e342e] text-[#4e342e]"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-[#4e342e] flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                {t('vendor.registrationPage.shopAddress')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="street" className="text-[#4e342e] font-medium">
                  {t('vendor.registrationPage.streetAddress')}
                </Label>
                <Input
                  id="street"
                  value={form.street}
                  onChange={(e) => handleInputChange('street', e.target.value)}
                  placeholder={t('vendor.registrationPage.streetAddressPlaceholder')}
                  className="border-[#4e342e] text-[#4e342e]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.city')}
                  </Label>
                  <Input
                    id="city"
                    value={form.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder={t('vendor.registrationPage.cityPlaceholder')}
                    className="border-[#4e342e] text-[#4e342e]"
                  />
                </div>

                <div>
                  <Label htmlFor="state" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.state')}
                  </Label>
                  <Input
                    id="state"
                    value={form.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    placeholder={t('vendor.registrationPage.statePlaceholder')}
                    className="border-[#4e342e] text-[#4e342e]"
                  />
                </div>

                <div>
                  <Label htmlFor="zipCode" className="text-[#4e342e] font-medium">
                    {t('vendor.registrationPage.zipCode')}
                  </Label>
                  <Input
                    id="zipCode"
                    value={form.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    placeholder={t('vendor.registrationPage.zipCodePlaceholder')}
                    className="border-[#4e342e] text-[#4e342e]"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="country" className="text-[#4e342e] font-medium">
                  {t('vendor.registrationPage.country')}
                </Label>
                <Input
                  id="country"
                  value={form.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  className="border-[#4e342e] text-[#4e342e]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Services Offered */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-[#4e342e] flex items-center gap-2">
                <Plus className="w-5 h-5" />
                {t('vendor.registrationPage.servicesOffered')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#6d4c41] mb-4">
                {t('vendor.registrationPage.servicesOfferedHint')}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {serviceCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <div key={category.id} className="flex items-center space-x-2 p-4 border border-[#fdf6f0] rounded-lg hover:bg-[#fdf6f0] transition-colors">
                      <Checkbox
                        id={category.id}
                        checked={form.services.includes(category.id)}
                        onCheckedChange={() => handleServiceToggle(category.id)}
                        className="border-[#4e342e] data-[state=checked]:bg-[#4e342e]"
                      />
                      <Label htmlFor={category.id} className="flex items-center gap-2 cursor-pointer">
                        <Icon className="w-4 h-4 text-[#4e342e]" />
                        <span className="text-[#4e342e] font-medium">{category.name}</span>
                      </Label>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Terms and Conditions */}
          <Card className="border-0 shadow-lg bg-[#fdf6f0]">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#4e342e] mt-0.5" />
                <div className="text-sm text-[#6d4c41]">
                  <p className="font-medium mb-2">{t('vendor.registrationPage.termsTitle')}</p>
                  <ul className="space-y-1 text-xs">
                    <li>• {t('vendor.registrationPage.term1')}</li>
                    <li>• {t('vendor.registrationPage.term2')}</li>
                    <li>• {t('vendor.registrationPage.term3')}</li>
                    <li>• {t('vendor.registrationPage.term4')}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-center">
            <Button
              type="submit"
              className="bg-[#4e342e] hover:bg-[#3b2c26] text-white px-12 py-4 text-lg font-semibold"
              disabled={loading}
            >
              {loading ? t('vendor.registrationPage.submitting') : t('vendor.registrationPage.submit')}
              <CheckCircle className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default VendorRegistrationPage;
