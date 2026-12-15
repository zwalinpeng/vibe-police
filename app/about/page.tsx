import Image from "next/image";

export default function About() {
    return (
        <>
            <div className="mx-4 md:mx-36 mt-4 mb-12">
                <div className="mb-4">
                    <h1 className="font-bold text-lg">
                        demo video, since api&#39;s got deprecated
                    </h1>
                    <p>
                        video is from before guest access was added,
                        unfortunately I do not have a video with guest access
                        ;-;
                    </p>
                    <video
                        className="p-2"
                        src="/vibe-police-demo.mp4"
                        controls
                    ></video>
                </div>
                <div className="mb-4">
                    <h1 className="font-bold text-lg">what is this?</h1>
                    <p>
                        a web app for u to see the stats of your spotify
                        playlists :D
                    </p>
                </div>
                <div className="mb-4">
                    <h1 className="font-bold text-lg">
                        where&#39;d the stats come from?
                    </h1>
                    <p>
                        everything besides vibe is the average of the number
                        spotify has for the tracks on your playlist. you can
                        find the definitions on their documentation{" "}
                        <a
                            href="https://developer.spotify.com/documentation/web-api/reference/get-audio-features"
                            className="font-bold hover:underline"
                        >
                            here
                        </a>
                    </p>
                </div>
                <div className="mb-4">
                    <h1 id="vibe" className="font-bold text-lg">
                        where&#39;d vibe come from then?
                    </h1>

                    <p>
                        it&#39;s on the readme{" "}
                        <a
                            href="https://github.com/zwalinpeng/vibe-police#"
                            className="font-bold hover:underline"
                        >
                            here
                        </a>
                    </p>
                </div>
                <div className="mb-4">
                    <h1 className="font-bold text-lg">
                        i don&#39;t want to give access to my spotify anymore{" "}
                        {">"}:(
                    </h1>
                    <p>
                        that&#39;s ok! just remove vibe police from{" "}
                        <a
                            className="hover:underline font-bold"
                            href="https://www.spotify.com/us/account/apps/"
                        >
                            here
                        </a>{" "}
                        :)
                    </p>
                </div>
            </div>
        </>
    );
}
