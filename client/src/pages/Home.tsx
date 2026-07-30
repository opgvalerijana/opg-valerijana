import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, MapPin, Leaf } from "lucide-react";
import { Link } from "wouter";

/**
 * OPG Valerijana - Home Page
 * Design: Warm Ecological Elegance
 * Color Scheme: Sage Green, Honey Gold, Deep Brown, Cream
 * Typography: Playfair Display (headings), Lato (body)
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/manus-storage/logo_bee_9a55e67c.png" alt="OPG Valerijana Logo" className="w-10 h-10" />
            <span className="text-xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              OPG Valerijana
            </span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">
              Početna
            </a>
            <a href="#story" className="text-sm font-medium hover:text-primary transition-colors">
              Naša Priča
            </a>
            <a href="#bees" className="text-sm font-medium hover:text-primary transition-colors">
              Svijet Pčela
            </a>
            <a href="#products" className="text-sm font-medium hover:text-primary transition-colors">
              Proizvodi
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Kontakt
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 md:py-32 overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Svjesno Pčelarstvo
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Otkrijte ljekovitu moć pčelinjih proizvoda i naučite kako zaštititi ova mala bića o kojima ovisi naš opstanak.
              </p>
              <div className="flex gap-4 pt-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <a href="#story">Saznaj više</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#contact">Kontaktiraj nas</a>
                </Button>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground pt-4">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Slunj, okružen šumom i proplancima</span>
              </div>
            </div>
            <div className="relative h-96 md:h-full min-h-96 rounded-2xl border border-border overflow-hidden">
              <img src="/plakat-1_d1fb5727.png" alt="OPG Valerijana pčelinjak" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-20 md:py-32 bg-secondary/5 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              Naša Priča
            </h2>
            <p className="text-lg text-muted-foreground">Od prava do pčelarstva: Put srca</p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              Moja priča s pčelarstvom započela je sasvim slučajno. Moj stric, <strong>Zdravko Žalac</strong> – ime koje kao da je oduvijek bilo predodređeno za pčelara – više se nije mogao aktivno brinuti za svoje zajednice. Prepustio mi je svoje pčele, a ja sam ih prihvatila, iskreno ne znajući što me točno čeka. No, uz njegovo neprocjenjivo znanje i nesebičnu pomoć, zakoračila sam u taj čarobni svijet.
            </p>

            <p className="text-lg leading-relaxed">
              Iako sam po struci <strong>magistar prava</strong>, životni put me kroz fizičke i emocionalne izazove usmjerio prema <strong>fitoterapiji i apiterapiji</strong>. Danas, briga o pčelama za mene nije samo proizvodnja, već misija. OPG Valerijana je rezultat te transformacije – mjesto gdje se pčelarstvo živi svjesno, s dubokim poštovanjem prema svakom krilu i svakoj kapi meda.
            </p>

            <p className="text-lg leading-relaxed">
              Naša proizvodnja je u potpunosti <strong>ekološka</strong>, jer vjerujemo da samo čista priroda može dati pravi lijek. Pčelinjaci se nalaze u čistoj prirodi, daleko od intenzivne poljoprivrede, grada i prometa, okruženi šumom i proplancima čistim zrakom.
            </p>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mt-8">
              <p className="text-center italic text-foreground">
                "Pčele nisu samo proizvođači meda — one su čuvari našeg opstanka."
              </p>
              <p className="text-center text-sm text-muted-foreground mt-3">— Ivana Žalac</p>
            </div>
          </div>
        </div>
      </section>

      {/* World of Bees - Educational Section */}
      <section id="bees" className="py-20 md:py-32">
        <div className="container max-w-4xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              Svijet Pčela
            </h2>
            <p className="text-lg text-muted-foreground">Zašto su pčele ključ našeg opstanka?</p>
          </div>

          <div className="prose prose-lg max-w-none text-foreground space-y-8">
            <p className="text-lg leading-relaxed">
              Pčele su jedne od najbitnijih bića na ovoj planeti, kako za opstanak cijelog ekosustava, tako i za nas ljude. Mi doslovno ovisimo o njihovom postojanju. Evo zašto:
            </p>

            <div className="grid md:grid-cols-2 gap-8 not-prose">
              <Card className="p-6 border border-border bg-card hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-semibold text-primary mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Oprašivanje
                </h3>
                <p className="text-foreground leading-relaxed">
                  Pčele su odgovorne za oprašivanje više od <strong>70% biljnih vrsta</strong> koje hrane čovječanstvo. Bez njih, naše bi police u trgovinama bile prazne, a bioraznolikost bi nepovratno nestala.
                </p>
              </Card>

              <Card className="p-6 border border-border bg-card hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-semibold text-primary mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Čuvari Prirode
                </h3>
                <p className="text-foreground leading-relaxed">
                  One su bioindikatori zdravlja okoliša. Tamo gdje pčele nestaju, priroda nam šalje upozorenje o prekomjernoj uporabi pesticida i industrijskom zagađenju.
                </p>
              </Card>

              <Card className="p-6 border border-border bg-card hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-semibold text-primary mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Hrana na Našim Stolovima
                </h3>
                <p className="text-foreground leading-relaxed">
                  Procjenjuje se da <strong>svaki treći zalogaj</strong> hrane koju konzumiramo dugujemo pčelama i drugim oprašivačima.
                </p>
              </Card>

              <Card className="p-6 border border-border bg-card hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-semibold text-primary mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Naša Uloga
                </h3>
                <p className="text-foreground leading-relaxed">
                  Širiti svijest o njihovoj važnosti i zaštititi ih u svijetu koji često zaboravlja na krhkost prirodne ravnoteže.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 md:py-32 bg-secondary/5 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              Darovi Prirode
            </h2>
            <p className="text-lg text-muted-foreground">Ekološki pčelinji proizvodi dostupni za prodaju</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Med */}
            <Card className="overflow-hidden border border-border hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center overflow-hidden">
                <img src="/med_a5b11842.png" alt="Med" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Med
                </h3>
                <p className="text-foreground leading-relaxed">
                  Čisti, ekološki med s naših pašnjaka. Bogatstvo prirode u svakoj žlici, puna zdravstvenih svojstava i autentičnog okusa.
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3">
                    Dostupan za prodaju – kontaktiraj nas za narudžbu
                  </p>
                </div>
              </div>
            </Card>

            {/* Propolis */}
            <Card className="overflow-hidden border border-border hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                <img src="/propo_c9b85f82.png" alt="Propolis" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Propolis
                </h3>
                <p className="text-foreground leading-relaxed">
                  Prirodni antibiotik, moćni čuvar imuniteta. Propolis je jedan od najvrjednijih pčelinjih proizvoda, bogat antioksidansima i antimikrobnim svojstvima.
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3">
                    Dostupan za prodaju – kontaktiraj nas za narudžbu
                  </p>
                </div>
              </div>
            </Card>

            {/* Medlica */}
            <Card className="overflow-hidden border border-border hover:shadow-lg transition-shadow md:col-span-1">
              <div className="h-48 bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center overflow-hidden">
                <img src="/medlica_35d18693.png" alt="Medlica" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Medlica
                </h3>
                <p className="text-foreground leading-relaxed">
                  Naš poseban ponos. Kremasta tekstura koja spaja slatko i gorko – spoj ekološkog meda i vrhunskog kakaa. Uživaj s lakoćom, bez grižnje savjesti.
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3">
                    Dostupan za prodaju – kontaktiraj nas za narudžbu
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 text-center">
            <p className="text-lg text-foreground mb-4">
              Svi proizvodi su dostupni za prodaju. Za narudžbe i više informacija, slobodno nas kontaktiraj.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a href="#contact">Kontaktiraj nas za narudžbu</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Counseling & Education Section */}
      <section className="py-20 md:py-32">
        <div className="container max-w-4xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              Savjetovanja i Edukacije
            </h2>
            <p className="text-lg text-muted-foreground">Fitoterapija i Apiterapija</p>
          </div>

          <Card className="p-8 border border-border bg-card">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-foreground">
                Kao magistar prava koji je pronašao mir u prirodi, svoje znanje o fitoterapiji i apiterapiji dijelim kroz individualna savjetovanja i edukacije. Vjerujem u holistički pristup zdravlju i moć prirode da nas vrati u ravnotežu.
              </p>

              <div className="space-y-4 pt-4">
                <h3 className="text-xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Što nudim:
                </h3>
                <ul className="space-y-3 text-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Individualna savjetovanja o fitoterapiji i apiterapiji</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Edukacije o važnosti pčela i ekološkom pčelarstvu</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Holistički pristup zdravlju i wellness</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Savjetovanja dostupna online i uživo</span>
                  </li>
                </ul>
              </div>

              <p className="text-sm text-muted-foreground italic pt-4 border-t border-border">
                Za više informacija o savjetovanjima i edukacijama, slobodno me kontaktiraj.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-primary/5 border-t border-border">
        <div className="container max-w-2xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              Kontaktiraj nas
            </h2>
            <p className="text-lg text-muted-foreground">Dostupna za upite, narudžbe i savjetovanja</p>
          </div>

          <Card className="p-8 border border-border bg-card space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">E-mail</h3>
                <a
                  href="mailto:ivana@opgvalerijana.hr"
                  className="text-primary hover:underline transition-colors"
                >
                  ivana@opgvalerijana.hr
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Lokacija</h3>
                <p className="text-muted-foreground">
                  OPG Valerijana<br />
                  Slunj, Hrvatska<br />
                  Okružen šumom i proplancima
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Dostupna sam za:
              </p>
              <ul className="mt-3 space-y-2 text-foreground text-sm">
                <li>• Narudžbe proizvoda (med, propolis, medlica)</li>
                <li>• Individualna savjetovanja o fitoterapiji i apiterapiji</li>
                <li>• Edukacije o pčelama i ekološkom pčelarstvu</li>
                <li>• Razmjenu znanja i iskustva</li>
              </ul>
            </div>
          </Card>

          <div className="text-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a href="mailto:ivana.balance.therapy@gmail.com">Pošalji e-mail</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/manus-storage/logo_bee_9a55e67c.png" alt="OPG Valerijana Logo" className="w-8 h-8" />
                <span className="font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  OPG Valerijana
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Svjesno pčelarstvo u suglasju s prirodom.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navigacija</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#home" className="hover:text-primary transition-colors">Početna</a></li>
                <li><a href="#story" className="hover:text-primary transition-colors">Naša Priča</a></li>
                <li><a href="#bees" className="hover:text-primary transition-colors">Svijet Pčela</a></li>
                <li><a href="#products" className="hover:text-primary transition-colors">Proizvodi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Kontakt</h4>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:ivana@opgvalerijana.hr" className="hover:text-primary transition-colors">
                  ivana@opgvalerijana.hr
                </a>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Slunj, Hrvatska
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 OPG Valerijana. Sva prava zadržana.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
