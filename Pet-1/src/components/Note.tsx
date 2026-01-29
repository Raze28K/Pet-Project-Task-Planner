interface NoteProps {
    title: string;
    content: string;
    date: number;
    complexity: string;
  }
  
  export function Note({ title, content,date,complexity }: NoteProps) {
    return (
      <div>
        <h2>{title}</h2>
        <p>{content}</p>
        <p>{date}</p>
        <p>{complexity}</p>
      </div>
    );
  }