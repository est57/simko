import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';

interface SignaturePadProps {
    onSave: (dataUrl: string) => void;
    onCancel: () => void;
}

const SignaturePad: React.FC<SignaturePadProps> = ({ onSave, onCancel }) => {
    const sigCanvas = useRef<SignatureCanvas>(null);

    const clear = () => sigCanvas.current?.clear();

    const save = () => {
        if (sigCanvas.current) {
            // Get base64 data
            const dataUrl = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
            onSave(dataUrl);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-4 rounded shadow-lg w-full max-w-lg">
                <h3 className="text-lg font-bold mb-2">Sign Document</h3>
                <div className="border border-gray-300 mb-4 h-64 bg-gray-50">
                    <SignatureCanvas
                        ref={sigCanvas}
                        penColor="black"
                        canvasProps={{ className: 'w-full h-full' }}
                    />
                </div>
                <div className="flex justify-end gap-2">
                    <button onClick={clear} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Clear</button>
                    <button onClick={onCancel} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                    <button onClick={save} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Sign & Save</button>
                </div>
            </div>
        </div>
    );
};

export default SignaturePad;
