const bubbles = [
  { size: 'w-20 h-20', left: '8%', top: '18%', color: 'bg-primary/20', delay: '0s', duration: '8s' },
  { size: 'w-32 h-32', left: '75%', top: '14%', color: 'bg-cyanAccent/15', delay: '1.5s', duration: '11s' },
  { size: 'w-14 h-14', left: '45%', top: '28%', color: 'bg-purple-500/20', delay: '0.8s', duration: '7s' },
  { size: 'w-24 h-24', left: '20%', top: '62%', color: 'bg-cyanAccent/15', delay: '2s', duration: '9.5s' },
  { size: 'w-36 h-36', left: '82%', top: '68%', color: 'bg-primary/15', delay: '0.4s', duration: '12s' },
  { size: 'w-16 h-16', left: '60%', top: '82%', color: 'bg-indigo-500/20', delay: '1.2s', duration: '8.5s' },
  { size: 'w-12 h-12', left: '12%', top: '85%', color: 'bg-primary/20', delay: '2.5s', duration: '7.5s' },
];

const BubbleBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {bubbles.map((bubble, index) => (
        <span
          key={index}
          className={`bubble-float absolute rounded-full blur-xl ${bubble.size} ${bubble.color}`}
          style={{
            left: bubble.left,
            top: bubble.top,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration,
          }}
        />
      ))}
    </div>
  );
};

export default BubbleBackground;