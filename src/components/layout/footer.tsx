import { Logo } from "@/components/logo";

const legalInfo = {
  name: "FS MOVEMENT / FIGHTING SPIRIT KIDS / SPORTS ET ARTS URBAINS",
  address: "31 RUE VIADER, 66130 BOULETERNERE",
  siren: "881 305 601",
  siret: "881 305 601 00018",
  juridic: "Association déclarée",
  rnaId: "W663005249",
  nafCode: "93.19Z (Autres activités liées au sport)",
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Développer et promouvoir les sports et arts urbains sous diverses formes et activités.
            </p>
          </div>
          <div className="space-y-4 text-sm text-muted-foreground md:col-span-2 md:pl-8">
            <h3 className="font-semibold text-foreground">Informations Juridiques</h3>
            <div className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                <p><strong>Nom:</strong> {legalInfo.name}</p>
                <p><strong>Adresse:</strong> {legalInfo.address}</p>
                <p><strong>Forme Juridique:</strong> {legalInfo.juridic}</p>
                <p><strong>Code NAF:</strong> {legalInfo.nafCode}</p>
                <p><strong>SIREN:</strong> {legalInfo.siren}</p>
                <p><strong>SIRET (siège):</strong> {legalInfo.siret}</p>
                <p><strong>Identifiant RNA:</strong> {legalInfo.rnaId}</p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} FS Movement Hub. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
