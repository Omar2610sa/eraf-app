"use client"

import logo from "@/public/assets/Logo (2).png"
import tel from "@/public/assets/icons/call.png"
import email from "@/public/assets/icons//sms.png"
import location from "@/public/assets/icons/location.png"
import facebook from "@/public/assets/icons/ic_baseline-facebook.png"
import instagram from "@/public/assets/icons/ri_instagram-fill.png"
import snapchat from "@/public/assets/icons/jam_snapchat.png"
import tiktok from "@/public/assets/icons/lineicons_tiktok.png"



import { memo } from 'react';
//
import Image from "next/image"
import { useTranslation } from "react-i18next"
import Link from "next/link"

const Footer = () => {
const {t} = useTranslation()
    return (
        <footer className="bg-footer text-white ">
            <div className='container relative overflow-hidden'>
                {/* background pattern */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-10 bg-repeat-y md:bg-repeat-x bg-[length:390px] md:bg-[300px]"

                />
                <div className=' flex flex-col gap-12 p-10 md:p-16'>

                    {/* Top Footer Start */}
                    <div className="flex flex-col md:flex-row justify-between items-start gap-10">

                        {/* 1 - Logo & Description */}
                        <div data-aos="fade-down" className="flex flex-col justify-center items-start gap-8 max-w-[316px]">
                            <Link href="/">
                                <Image src={logo} alt="logo" />
                            </Link>
                            <p className="text-sm leading-relaxed ">{t('companyDescription')}</p>
                        </div>

                        {/* 2 - Site Map */}
                        <div data-aos="fade-down" className="flex flex-col gap-8">
                            <h2 className="text-xl ">{t('siteMap')}</h2>
                            <div className="flex justify-start items-start gap-10">
                                <div className="flex flex-col gap-6">
                                    <Link href="/" className=" cursor-pointer">{t('home')}</Link>
                                    <Link href="/من-نحن" className=" cursor-pointer ">{t('about')}</Link>
                                    <Link href="/الخدمات" className="cursor-pointer  ">{t('services')}</Link>
                                    <Link href="/الإدارات" className="cursor-pointer  ">{t('departments')}</Link>
                                </div>
                                <div className="flex flex-col gap-6">
                                    <Link href="/المدونة" className="cursor-pointer ">{t('blog')}</Link>
                                    <Link href="/إنضم-إلينا" className=" cursor-pointer">{t('join')}</Link>
                                    <Link href="/تواصل-معانا" className="cursor-pointer ">{t('contact')}</Link>
                                </div>
                            </div>
                        </div>

                        {/* 3 - Contact Info */}
                        <div data-aos="fade-down" className="flex flex-col gap-8 ">
                            <h2 className="text-xl ">{t('contactInfo')}</h2>
                            <div className="flex flex-col gap-6">
                                <div className="flex gap-2">
                                    <Image src={tel} className="w-6 h-6" alt="phone" loading="lazy" />
                                    <span>
                                        +966 0500012454
                                        </span>
                                </div>
                                <div className="flex gap-2">
                                    <Image src={email} className=" w-6 h-6" alt="email" loading="lazy" />
                                    <span>info@araf.com</span>
                                </div>
                                <div className="flex gap-2">
                                    <Image src={location} className=" w-6 h-6" alt="location" loading="lazy" />
                                    {t('riyadhAddress')}
                                </div>
                            </div>
                        </div>

                        {/* 4 - Social Media */}
                        <div data-aos="fade-down" className="flex flex-col gap-8">
                            <h2 className="text-xl ">{t('followUs')}</h2>
                            <div className="flex justify-between items-center gap-5">
                                {/* Icons */}
                                <Image className="w-7 h-7" src={facebook} alt="facebook" />
                                <Image className="w-7 h-7" src={instagram} alt="instagram" />
                                <Image className="w-7 h-7" src={snapchat} alt="snapchat" />
                                <Image className="w-7 h-7" src={tiktok} alt="tiktok" />
                            </div>
                        </div>

                    </div>
                    {/* Top Footer End */}

                    <hr />

                    {/* Bottom Footer */}
                    <div className="flex flex-col-reverse md:flex-row justify-between gap-5 md:items-start ">
                        <p data-aos="fade-right">{t('copyright')}</p>
                        <div data-aos="fade-left" className="flex gap-8">
                            <Link href="/سياسة-الخصوصية" className="cursor-pointer">{t('privacy')}</Link>
                            <Link href="/الشروط-والأحكام" className="cursor-pointer">{t('terms')}</Link>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default memo(Footer)

