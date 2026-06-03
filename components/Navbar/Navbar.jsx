"use client"
import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import CloseIcon from '@mui/icons-material/Close'
import Link from 'next/link'
import Image from 'next/image'
import LanguageSwitcher from './Languageswitcher'
import Logo from "@/public/assets/Logo (2).png"
import { MenuIcon } from 'lucide-react'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { t } = useTranslation()

    const toggleMenu = useCallback(() => {
        setIsMenuOpen((prev) => !prev)
    }, [])

    const linkClass = (isLast = false) =>
        `p-6 w-full ${!isLast ? ' border-b border-gray-200' : ''}`

    return (
        <div className='bg-white shadow-primary sticky top-0 left-0 right-0 z-50'>

            <div className='w-full container flex justify-between items-center py-4'>

                <div className='flex justify-between items-center gap-3'>
                    <div>
                        <Link href="/">
                            <Image src={Logo} width={119} height={60} alt='إراف' />
                        </Link>
                    </div>

                    <nav className='hidden md:block'>
                        <ul className='navBarList flex [&_li]:flex [&_li]:justify-between [&_li]:items-center [&_li]:mx-5'>
                            <li><Link href="/">{t('home')}</Link></li>
                            <li><Link href="/من-نحن">{t('about')}</Link></li>
                            <li><Link href="/الخدمات">{t('services')}</Link></li>
                            <li><Link href="/الإدارات">{t('departments')}</Link></li>
                            <li><Link href="/المدونة">{t('blog')}</Link></li>
                            <li><Link href="/إنضم-إلينا">{t('join')}</Link></li>
                        </ul>
                    </nav>
                </div>

                <div className='flex justify-between items-center gap-4 md:gap-10'>
                    <div className='flex items-center gap-2 cursor-pointer'>
                        <LanguageSwitcher />
                    </div>

                    <Link href="/تواصل-معانا">
                        <button className='primary-btn hidden lg:block'>
                            {t('contact')}
                        </button>
                    </Link>

                    <button className='md:hidden' onClick={toggleMenu}>
                        <MenuIcon />
                    </button>
                </div>

                {/* Overlay */}
                <div
                    className='fixed inset-0 bg-black md:hidden z-40'
                    style={{
                        opacity: isMenuOpen ? 0.3 : 0,
                        pointerEvents: isMenuOpen ? 'auto' : 'none',
                        transition: 'opacity 0.3s ease',
                    }}
                    onClick={toggleMenu}
                />

                {/* Mobile Menu */}
                <div
                    className='fixed top-0 h-screen w-full bg-white md:hidden flex flex-col z-50'
                    style={{
                        transform: isMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
                        transition: 'transform 0.35s ease',
                    }}
                >
                    {/* Header - Gradient */}
                    <div
                        className='relative w-full flex items-center justify-center flex-shrink-0'
                        style={{
                            background: 'linear-gradient(180deg, #E9FBFF 0%, #FBFBFB 100%)',
                            height: '131px',
                        }}
                    >
                        <Image src={Logo} width={150} height={56} alt='إراف' />
                        <button
                            onClick={toggleMenu}
                            className='absolute left-4 top-6 flex items-center justify-center rounded-full'
                            style={{ background: '#014755', width: '32px', height: '32px' }}
                        >
                            <CloseIcon style={{ color: 'white', fontSize: '24px' }} />
                        </button>
                    </div>

                    {/* Menu Links */}
                    <div className='w-full flex flex-col px-4 mt-10 font-semibold text-lg'>
                        <Link href="/" onClick={toggleMenu} className={linkClass()}>{t('home')}</Link>
                        <Link href="/من-نحن" onClick={toggleMenu} className={linkClass()}>{t('about')}</Link>
                        <Link href="/الخدمات" onClick={toggleMenu} className={linkClass()}>{t('services')}</Link>
                        <Link href="/الإدارات" onClick={toggleMenu} className={linkClass()}>{t('departments')}</Link>
                        <Link href="/المدونة" onClick={toggleMenu} className={linkClass()}>{t('blog')}</Link>
                        <Link href="/إنضم-إلينا" onClick={toggleMenu} className={linkClass()}>{t('join')}</Link>
                        <Link href="/تواصل-معانا" onClick={toggleMenu} className={linkClass(true)}>{t('contact')}</Link>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Navbar