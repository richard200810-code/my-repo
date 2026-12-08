import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Image } from '@/components/ui/image';

export default function StoresPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="w-full max-w-[100rem] mx-auto px-8 md:px-16 lg:px-24 py-16">
        {/* Storefront Image */}
        <div className="w-full">
          <Image
            src="https://static.wixstatic.com/media/37e681_14e40ab04785460c90e53a3844d4e5d9~mv2.jpg"
            alt="Imagen ilustrativa de tienda LUX HAIR"
            width={1600}
            className="w-full h-auto"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
