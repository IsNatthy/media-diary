import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface Props {
  children: React.ReactNode
  fullWidth?: boolean
}

export const PageWrapper = ({ children, fullWidth = false }: Props) => {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col pt-[80px]">
      <Navbar />
      <main className={`flex-grow w-full ${fullWidth ? '' : 'pt-xl px-margin pb-xl max-w-7xl mx-auto'}`}>
        {children}
      </main>
      <Footer />
    </div>
  )
}