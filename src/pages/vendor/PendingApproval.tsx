import React, { useEffect, useRef, useState } from 'react';
import { useSupabaseAuth } from '@/contexts/SupabaseAuthContext';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, Camera, CheckCircle2, Clock, Loader2, Mail, Phone, User, Building, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

// Mandatory before approveVendorHandler (backend) will approve this vendor —
// see backend/src/routes/vendor.ts's GET/POST /:vendorId/shop-image.
const ShopImageUpload = ({ vendorUserId }: { vendorUserId: string }) => {
  const { t } = useTranslation();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get<any>(`/vendor/${vendorUserId}/shop-image`);
        if (!cancelled) setImageUrl(res?.data?.data?.imageUrl || null);
      } catch (err) {
        console.error('Failed to fetch shop image status:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [vendorUserId]);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image must be smaller than 10MB');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);
    try {
      const res = await api.post<any>(`/vendor/${vendorUserId}/shop-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setImageUrl(res?.data?.data?.imageUrl || null);
      toast.success('Shop photo uploaded');
    } catch (err) {
      console.error('Shop image upload failed:', err);
      toast.error('Failed to upload shop photo. Please try again.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="border-0 shadow-xl bg-white mb-6">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Camera className="w-5 h-5 text-[#4e342e]" />
          <span>Shop Photo</span>
          <Badge className="bg-red-500 text-white text-xs">Required</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin text-[#4e342e]" />
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Shop"
                className="w-28 h-28 object-cover rounded-xl border border-[#f5e6d3]"
              />
            ) : (
              <div className="w-28 h-28 rounded-xl border-2 border-dashed border-[#f5e6d3] flex items-center justify-center text-[#6d4c41]">
                <Camera className="w-8 h-8" />
              </div>
            )}
            <div className="flex-1">
              {imageUrl ? (
                <p className="text-sm text-green-700 font-medium flex items-center gap-1 mb-2">
                  <CheckCircle2 className="w-4 h-4" /> Shop photo uploaded
                </p>
              ) : (
                <p className="text-sm text-[#6d4c41] mb-2">
                  Add a clear photo of your shop front or interior. We can&apos;t approve your
                  application until this is uploaded.
                </p>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelected}
                className="hidden"
                id="shop-image-input"
              />
              <Button
                type="button"
                variant="outline"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="border-[#4e342e] text-[#4e342e] hover:bg-[#4e342e] hover:text-white"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...
                  </>
                ) : imageUrl ? (
                  'Replace photo'
                ) : (
                  'Upload photo'
                )}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const PendingApproval = () => {
  const { user, vendor } = useSupabaseAuth();
  const { t } = useTranslation();

  // If vendor record exists, use its status. Otherwise fallback to user status.
  // This accounts for the case where a user is REJECTED (no vendor record) or PENDING_APPROVAL.
  const vendorStatus = vendor?.status || user?.status || 'PENDING_APPROVAL';
  const isRejected = vendorStatus === 'REJECTED';
  const isPending = vendorStatus === 'PENDING' || vendorStatus === 'PENDING_APPROVAL' || vendorStatus === 'PENDING_VERIFICATION';
  const rejectionReason = vendor?.rejectionReason;

  const headerTitle = isRejected
    ? t('vendor.pending.titleRejected')
    : t('vendor.pending.titlePending');

  const headerSubtitle = isRejected
    ? t('vendor.pending.subtitleRejected')
    : t('vendor.pending.subtitlePending');

  const applicationStatusBadge = isRejected
    ? t('vendor.pending.badgeRejected')
    : t('vendor.pending.badgePending');

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff5f5] via-[#fffaf5] to-[#ffffff] p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div {...fadeIn}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#4e342e] to-[#6d4c41] rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-[#4e342e] mb-2">
              {headerTitle}
            </h1>
            <p className="text-lg text-[#6d4c41]">
              {headerSubtitle}
            </p>
          </div>

          {/* Status Card */}
          <Card className="border-0 shadow-xl bg-white mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-[#4e342e]" />
                  <span>{t('vendor.pending.applicationStatus')}</span>
                </span>
                <Badge className={`${isRejected ? 'bg-red-500' : 'bg-yellow-500'} text-white`}>{applicationStatusBadge}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {isPending && (
                  <>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 animate-pulse" />
                      <div>
                        <p className="text-[#4e342e] font-medium">{t('vendor.pending.steps.received.title')}</p>
                        <p className="text-sm text-[#6d4c41]">
                          {t('vendor.pending.steps.received.description')}
                        </p>
                      </div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#f5e6d3] to-transparent" />
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-gray-300 rounded-full mt-2" />
                      <div>
                        <p className="text-[#4e342e] font-medium">{t('vendor.pending.steps.review.title')}</p>
                        <p className="text-sm text-[#6d4c41]">
                          {t('vendor.pending.steps.review.description')}
                        </p>
                      </div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#f5e6d3] to-transparent" />
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-gray-300 rounded-full mt-2" />
                      <div>
                        <p className="text-[#4e342e] font-medium">{t('vendor.pending.steps.decision.title')}</p>
                        <p className="text-sm text-[#6d4c41]">
                          {t('vendor.pending.steps.decision.description')}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {isRejected && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-left">
                    <p className="text-[#b91c1c] font-semibold mb-2">{t('vendor.pending.rejectedNote')}</p>
                    {rejectionReason ? (
                      <p className="text-sm text-[#7f1d1d]">{rejectionReason}</p>
                    ) : (
                      <p className="text-sm text-[#7f1d1d]">{t('vendor.pending.rejectedDefault')}</p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {isPending && user?.id && <ShopImageUpload vendorUserId={user.id} />}

          {/* What Happens Next */}
          <Card className="border-0 shadow-xl bg-white mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-[#4e342e]" />
                <span>What Happens Next?</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {isPending ? (
                  <>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#4e342e]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#4e342e] font-semibold">1</span>
                      </div>
                      <div>
                        <p className="text-[#4e342e] font-medium mb-1">{t('vendor.pending.nextSteps.email.title')}</p>
                        <p className="text-sm text-[#6d4c41]">
                          {t('vendor.pending.nextSteps.email.description', { email: user?.email })}
                        </p>
                      </div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#f5e6d3] to-transparent" />
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#4e342e]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#4e342e] font-semibold">2</span>
                      </div>
                      <div>
                        <p className="text-[#4e342e] font-medium mb-1">{t('vendor.pending.nextSteps.access.title')}</p>
                        <p className="text-sm text-[#6d4c41]">
                          {t('vendor.pending.nextSteps.access.description')}
                        </p>
                      </div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#f5e6d3] to-transparent" />
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-[#4e342e]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#4e342e] font-semibold">3</span>
                      </div>
                      <div>
                        <p className="text-[#4e342e] font-medium mb-1">{t('vendor.pending.nextSteps.prepare.title')}</p>
                        <p className="text-sm text-[#6d4c41]">
                          {t('vendor.pending.nextSteps.prepare.description')}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-[#6d4c41] text-sm">
                    {t('vendor.pending.reapplyHint')}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Application Details */}
          <Card className="border-0 shadow-xl bg-white">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="w-5 h-5 text-[#4e342e]" />
                <span>Application Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <User className="w-5 h-5 text-[#6d4c41] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#6d4c41]">Owner Name</p>
                      <p className="text-[#4e342e] font-medium">
                        {user?.firstName} {user?.lastName}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-[#6d4c41] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#6d4c41]">Email Address</p>
                      <p className="text-[#4e342e] font-medium">{user?.email}</p>
                    </div>
                  </div>
                  {user?.phone && (
                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-[#6d4c41] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#6d4c41]">Phone Number</p>
                        <p className="text-[#4e342e] font-medium">{user.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Building className="w-5 h-5 text-[#6d4c41] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#6d4c41]">Shop Name</p>
                      <p className="text-[#4e342e] font-medium">{vendor?.shopName || 'N/A'}</p>
                    </div>
                  </div>
                  {vendor?.address && (
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-[#6d4c41] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#6d4c41]">Business Address</p>
                        <p className="text-[#4e342e] font-medium">
                          {vendor.address}, {vendor.city}, {vendor.state} {vendor.zipCode}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start space-x-3">
                    <Badge className={`${isRejected ? 'bg-red-500' : 'bg-yellow-500'} text-white`}>{applicationStatusBadge}</Badge>
                  </div>
                </div>
              </div>
              {isRejected && rejectionReason && (
                <div className="mt-6 border border-red-200 bg-red-50 rounded-lg p-4 text-left">
                  <p className="text-sm text-red-700 font-semibold mb-2">{t('vendor.auth.rejectionReasonLabel')}</p>
                  <p className="text-sm text-red-600 whitespace-pre-wrap">{rejectionReason}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Help Section */}
          <div className="mt-8 text-center">
            <p className="text-[#6d4c41] mb-4">
              {t('vendor.pending.supportPrompt')}
            </p>
            <p className="text-[#4e342e] font-medium">
              support@homebonzenga.com
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PendingApproval;



