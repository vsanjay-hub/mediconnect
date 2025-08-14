import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChatBot } from '@/components/ui/chatbot';
import { MessageCircle } from 'lucide-react';

export function FloatingChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-primary to-secondary hover:scale-110 transition-all duration-200 z-50"
          size="sm"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}
      
      {isOpen && (
        <ChatBot
          isMinimized={isMinimized}
          onMinimize={handleMinimize}
          onClose={handleClose}
        />
      )}
    </>
  );
}
