import '@/styles/global.css';
import Header from '@/components/Header'
import { WatchlistProvider } from '@/context/WatchlistsContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { NotificationList } from '@/components/Notification';
import { UserProvider } from '@/context/UserContext';

export default function RootLayout({children,}: { children: React.ReactNode }) {
    return (
        <html lang="en" className='mdl-js'>
            <head>
                <title>Film Forum</title>
                <link rel = "icon" type = "image/png" href = "images/Favicon.png" />
            </head>
            <body className='scroll-box'>

                <NotificationProvider>
                    <UserProvider>
                        <Header/>
                        <WatchlistProvider>
                            {children}
                        </WatchlistProvider>
                        <NotificationList />
                    </UserProvider>
                </NotificationProvider>

                <footer className='h-[5rem]'>

                </footer>
            </body>
        </html>
    )
}
