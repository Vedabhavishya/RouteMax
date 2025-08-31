import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./components/ui/dialog";
import { Button } from "./components/ui/button";
import { Textarea } from "./components/ui/textarea";
import { MessageSquare } from "lucide-react";

const FeedbackModal = ({ isOpen, onClose, onSubmit, trackingId }) => {
  const [feedbackText, setFeedbackText] = useState("");

  const handleSubmit = () => {
    if (!feedbackText.trim()) {
      alert("Please write feedback before submitting.");
      return;
    }
    onSubmit(feedbackText);
    setFeedbackText("");
  };

  const handleClose = () => {
    setFeedbackText("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Send Feedback
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Tracking ID: <span className="font-mono font-semibold">{trackingId}</span>
          </p>
          <Textarea
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Write your feedback here..."
            className="min-h-[100px]"
          />
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              Send Feedback
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;