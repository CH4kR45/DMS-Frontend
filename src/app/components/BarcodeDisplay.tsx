import { Download } from 'lucide-react';
import { Button } from './ui/button';

interface BarcodeDisplayProps {
  code: string;
  type?: 'barcode' | 'qr';
}

export function BarcodeDisplay({ code, type = 'barcode' }: BarcodeDisplayProps) {
  return (
    <div className="space-y-3">
      <div className="aspect-[3/1] bg-muted rounded-lg flex flex-col items-center justify-center p-4">
        {type === 'barcode' ? (
          <div className="space-y-2 w-full">
            <div className="flex justify-center gap-0.5">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="bg-foreground"
                  style={{
                    width: '3px',
                    height: `${Math.random() * 40 + 40}px`,
                  }}
                />
              ))}
            </div>
            <p className="text-center text-sm font-mono">{code}</p>
          </div>
        ) : (
          <div className="grid grid-cols-10 gap-1">
            {[...Array(100)].map((_, i) => (
              <div
                key={i}
                className={`h-3 w-3 ${Math.random() > 0.5 ? 'bg-foreground' : 'bg-background'}`}
              />
            ))}
          </div>
        )}
      </div>
      <Button variant="outline" size="sm" className="w-full gap-2">
        <Download className="h-4 w-4" />
        Download {type === 'barcode' ? 'Barcode' : 'QR Code'}
      </Button>
    </div>
  );
}
