const COLORS = [
    { hex: '#3B82F6', name: 'Blue' },
    { hex: '#8B5CF6', name: 'Purple' },
    { hex: '#EC4899', name: 'Pink' },
    { hex: '#EF4444', name: 'Red' },
    { hex: '#F97316', name: 'Orange' },
    { hex: '#EAB308', name: 'Yellow' },
    { hex: '#22C55E', name: 'Green' },
    { hex: '#14B8A6', name: 'Teal' },
    { hex: '#64748B', name: 'Slate' },
]

export default function ColorPicker({ value, onChange }) {
    return (
        <div>
            <label className="block text-sm text-slate-400 mb-2">Color</label>
            <div className="flex gap-2 flex-wrap">
                {COLORS.map((c) => (
                    <button
                        key={c.hex}
                        type="button"
                        title={c.name}
                        onClick={() => onChange(c.hex)}
                        className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                        style={{
                            backgroundColor: c.hex,
                            borderColor: value === c.hex ? '#fff' : 'transparent',
                            transform: value === c.hex ? 'scale(1.2)' : undefined,
                        }}
                    />
                ))}
            </div>
        </div>
    )
}
