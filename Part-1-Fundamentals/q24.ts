type ApiResponse =
    | { success: true; data: string }
    | { success: false; error: string };

function handleResponse(response: ApiResponse): void {
    if (response.success === true) {
        console.log(response.data);
    } else {
        console.log(response.error);
    }
}

handleResponse({
    success: true,
    data: "Data received"
});

handleResponse({
    success: false,
    error: "Request failed"
});