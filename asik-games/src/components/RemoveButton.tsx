"use client"
export default function RemoveButton({ handleRemove, loading }: { handleRemove: () => Promise<void>; loading: boolean; }) {

    return (
        <>
            {/* remove button */}
            <div className="card-actions justify-center w-full">
                {loading ? (
                    <span className="loading loading-spinner btn-outline loading-sm justify-center"></span>
                ) : (
                    <button onClick={handleRemove} className="btn btn-outline w-full">Remove Wishlist</button>
                )}
            </div>
        </>
    )
}