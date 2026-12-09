import Modal from './Modal';
import LazyImage from './LazyImage';
import Button from './Button';

export default function ArticleModal({ article, onClose, onEnquire }) {
  return (
    <Modal
      isOpen={Boolean(article)}
      onClose={onClose}
      title={article?.title || 'Field guide'}
      maxWidth="max-w-xl"
    >
      {article && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span className="rounded-[4px] bg-mist px-2 py-1 font-medium text-sea-blue-ink">
              {article.category}
            </span>
            <span>{article.readTime}</span>
          </div>
          <LazyImage
            src={article.image}
            alt={article.alt}
            placeholderColor={article.placeholderColor}
            aspectClass="aspect-[16/9]"
            className="rounded-[8px]"
          />
          <div className="space-y-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
            {article.content.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-3 border-t border-hairline">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                onEnquire({ destination: '' });
              }}
            >
              Ask a route planner
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
