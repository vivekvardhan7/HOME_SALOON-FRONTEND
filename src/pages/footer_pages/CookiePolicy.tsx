import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import Navigation from '@/components/Navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from '@/components/ui/card';
import { Cookie, Shield, Settings, Info, Globe, Lock } from 'lucide-react';

const CookiePolicy: React.FC = () => {
    const { openPreferences } = useCookieConsent();
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-[#fdf6f0]">
            <Navigation />

            {/* Hero Section */}
            <section className="pt-40 pb-16 bg-gradient-to-br from-[#4e342e] to-[#3b2c26] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
                            {t('cookiePolicyPage.title')}
                        </h1>
                        <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                            {t('cookiePolicyPage.subtitle')}
                        </p>
                        <div className="mt-8">
                            <Button
                                onClick={openPreferences}
                                className="bg-white text-[#4e342e] hover:bg-gray-100 font-bold px-8 py-6 text-lg shadow-xl"
                            >
                                {t('cookiePolicyPage.managePreferences')}
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

                    {/* Introduction */}
                    <div className="prose max-w-none">
                        <p className="text-lg text-[#6d4c41] leading-relaxed">
                            {t('cookiePolicyPage.intro')}
                        </p>
                    </div>

                    {/* What are Cookies */}
                    <Card className="border-0 shadow-md bg-white overflow-hidden">
                        <div className="bg-[#4e342e]/5 p-6 border-b border-[#e7dacb]">
                            <div className="flex items-center gap-3">
                                <Cookie className="w-6 h-6 text-[#4e342e]" />
                                <h2 className="text-2xl font-serif font-bold text-[#4e342e]">{t('cookiePolicyPage.whatAreCookies.title')}</h2>
                            </div>
                        </div>
                        <CardContent className="p-6 text-[#6d4c41] space-y-4">
                            <p>
                                {t('cookiePolicyPage.whatAreCookies.p1')}
                            </p>
                            <p>
                                {t('cookiePolicyPage.whatAreCookies.p2')}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Types of Cookies */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-serif font-bold text-[#4e342e] text-center">{t('cookiePolicyPage.types.title')}</h2>

                        <div className="grid gap-6 md:grid-cols-2">
                            <Card className="border-[#e7dacb] bg-white">
                                <CardContent className="p-6">
                                    <Shield className="w-8 h-8 text-[#4e342e] mb-4" />
                                    <h3 className="text-xl font-bold text-[#4e342e] mb-2">{t('cookiePolicyPage.types.necessary.title')}</h3>
                                    <p className="text-[#6d4c41] text-sm">
                                        {t('cookiePolicyPage.types.necessary.description')}
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-[#e7dacb] bg-white">
                                <CardContent className="p-6">
                                    <Settings className="w-8 h-8 text-[#4e342e] mb-4" />
                                    <h3 className="text-xl font-bold text-[#4e342e] mb-2">{t('cookiePolicyPage.types.functional.title')}</h3>
                                    <p className="text-[#6d4c41] text-sm">
                                        {t('cookiePolicyPage.types.functional.description')}
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-[#e7dacb] bg-white">
                                <CardContent className="p-6">
                                    <Globe className="w-8 h-8 text-[#4e342e] mb-4" />
                                    <h3 className="text-xl font-bold text-[#4e342e] mb-2">{t('cookiePolicyPage.types.analytics.title')}</h3>
                                    <p className="text-[#6d4c41] text-sm">
                                        {t('cookiePolicyPage.types.analytics.description')}
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-[#e7dacb] bg-white">
                                <CardContent className="p-6">
                                    <Info className="w-8 h-8 text-[#4e342e] mb-4" />
                                    <h3 className="text-xl font-bold text-[#4e342e] mb-2">{t('cookiePolicyPage.types.marketing.title')}</h3>
                                    <p className="text-[#6d4c41] text-sm">
                                        {t('cookiePolicyPage.types.marketing.description')}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* How to Control */}
                    <Card className="border-0 shadow-md bg-white overflow-hidden">
                        <div className="bg-[#4e342e]/5 p-6 border-b border-[#e7dacb]">
                            <div className="flex items-center gap-3">
                                <Lock className="w-6 h-6 text-[#4e342e]" />
                                <h2 className="text-2xl font-serif font-bold text-[#4e342e]">{t('cookiePolicyPage.howToControl.title')}</h2>
                            </div>
                        </div>
                        <CardContent className="p-6 text-[#6d4c41] space-y-4">
                            <p>
                                {t('cookiePolicyPage.howToControl.p1')}
                            </p>
                            <p>
                                {t('cookiePolicyPage.howToControl.p2')}
                            </p>
                            <div className="pt-4">
                                <Button onClick={openPreferences} variant="outline" className="border-[#4e342e] text-[#4e342e]">
                                    {t('cookiePolicyPage.howToControl.openSettings')}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact */}
                    <div className="text-center pt-8 border-t border-[#e7dacb]">
                        <h3 className="text-xl font-bold text-[#4e342e] mb-4">{t('cookiePolicyPage.contact.title')}</h3>
                        <p className="text-[#6d4c41] mb-6">
                            {t('cookiePolicyPage.contact.text')}
                        </p>
                        <div className="inline-flex items-center justify-center px-6 py-3 bg-[#fdf6f0] rounded-full text-[#4e342e] border border-[#e7dacb] font-medium">
                            homebonzenga@outlook.com
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default CookiePolicy;
