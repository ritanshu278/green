import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wallet, CheckCircle, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const WalletConnection = () => {
  const { publicKey, connected } = useWallet();
  const { toast } = useToast();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (!connected) {
    return (
      <div className="flex items-center gap-3">
        <WalletMultiButton className="gradient-primary" />
        <Badge variant="outline" className="text-warning border-warning/20">
          <Wallet className="w-3 h-3 mr-1" />
          Wallet Required
        </Badge>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-success border-success/20">
          <CheckCircle className="w-3 h-3 mr-1" />
          Solana Testnet
        </Badge>

        <Badge variant="secondary" className="font-mono">
          <Wallet className="w-3 h-3 mr-1" />
          {formatAddress(publicKey!.toBase58())}
        </Badge>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => window.open(`https://explorer.solana.com/address/${publicKey!.toBase58()}?cluster=testnet`, '_blank')}
          size="sm"
          variant="outline"
        >
          <ExternalLink className="w-3 h-3 mr-1" />
          View on Explorer
        </Button>

        <WalletMultiButton />
      </div>
    </div>
  );
};

export default WalletConnection;