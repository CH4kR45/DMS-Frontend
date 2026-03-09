import { useState } from 'react';
import { Camera, Upload, ScanLine, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useNavigate } from 'react-router';

type ScanResult = {
  code: string;
  type: 'qr' | 'barcode';
  status: 'found' | 'not-found';
  document?: {
    refNumber: string;
    source: string;
    status: string;
  };
};

export function ScannerPage() {
  const navigate = useNavigate();
  const [manualCode, setManualCode] = useState('');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleManualScan = () => {
    // Simulate scanning
    const mockResult: ScanResult = {
      code: manualCode,
      type: 'barcode',
      status: 'found',
      document: {
        refNumber: 'DOC-2024-001',
        source: 'Finance Department',
        status: 'Completed',
      },
    };
    setScanResult(mockResult);
  };

  const handleCameraScan = () => {
    setIsScanning(true);
    // Simulate camera scanning delay
    setTimeout(() => {
      const mockResult: ScanResult = {
        code: 'SN-2024-00123',
        type: 'qr',
        status: 'found',
        document: {
          refNumber: 'DOC-2024-002',
          source: 'HR Department',
          status: 'Pending',
        },
      };
      setScanResult(mockResult);
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">QR / Barcode Scanner</h1>
        <p className="text-muted-foreground">Scan documents using camera, file upload, or manual input</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Camera Scanner</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                {isScanning ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                    <div className="text-center space-y-3">
                      <ScanLine className="h-12 w-12 mx-auto text-primary animate-pulse" />
                      <p className="text-sm">Scanning...</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <Camera className="h-16 w-16 mx-auto text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Camera preview</p>
                  </div>
                )}
              </div>
              <Button
                onClick={handleCameraScan}
                disabled={isScanning}
                className="w-full bg-primary hover:bg-primary/90 gap-2"
              >
                <Camera className="h-4 w-4" />
                {isScanning ? 'Scanning...' : 'Start Camera Scan'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upload Image</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-3">
                  Upload image containing QR/Barcode
                </p>
                <input type="file" className="hidden" accept="image/*" id="image-upload" />
                <label htmlFor="image-upload">
                  <Button variant="outline" asChild>
                    <span>Browse Images</span>
                  </Button>
                </label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="manualCode">Enter Code Manually</Label>
                <Input
                  id="manualCode"
                  placeholder="Enter barcode or QR code..."
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleManualScan();
                    }
                  }}
                />
              </div>
              <Button
                onClick={handleManualScan}
                variant="outline"
                className="w-full gap-2"
                disabled={!manualCode}
              >
                <ScanLine className="h-4 w-4" />
                Scan Code
              </Button>
              <p className="text-xs text-muted-foreground">
                Supports USB barcode scanner input (keyboard emulation)
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Scan Result</CardTitle>
          </CardHeader>
          <CardContent>
            {scanResult ? (
              <div className="space-y-4">
                <div className={`flex items-center gap-3 p-4 rounded-lg ${
                  scanResult.status === 'found' 
                    ? 'bg-primary/10 border-2 border-primary' 
                    : 'bg-destructive/10 border-2 border-destructive'
                }`}>
                  {scanResult.status === 'found' ? (
                    <CheckCircle className="h-8 w-8 text-primary flex-shrink-0" />
                  ) : (
                    <AlertCircle className="h-8 w-8 text-destructive flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">
                      {scanResult.status === 'found' ? 'Document Found!' : 'Not Found'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Code: {scanResult.code}
                    </p>
                  </div>
                </div>

                {scanResult.status === 'found' && scanResult.document && (
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-accent rounded-lg">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Reference Number</p>
                          <p className="font-semibold">{scanResult.document.refNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Source</p>
                          <p>{scanResult.document.source}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Status</p>
                          <p className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                            {scanResult.document.status}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => navigate('/documents/1')}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      View Full Document
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <ScanLine className="h-16 w-16 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  No scan result yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Use any of the scanning methods to begin
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
