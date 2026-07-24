import api from "./api";

export async function createBusiness(data) {

    const response = await api.post(
        "/businesses",
        data
    );

    return response.data;

}

export async function getBusiness() {

    const response = await api.get(
        "/businesses/me"
    );

    return response.data;

}

export async function updateBusiness(data) {

    const response = await api.put(
        "/businesses/me",
        data
    );

    return response.data;

}

export async function getBusinessMembers() {

    const response = await api.get(
        "/businesses/members"
    );

    return response.data;

}

export const createInvitation = async (email) => {

    const response = await api.post(
        "/business-invitations",
        {
            email
        }
    );

    return response.data;

};

export const acceptInvitation = async (token) => {

    const response = await api.post(
        `/business-invitations/accept/${token}`
    );

    return response.data;

};

export const getMyInvitations = async () => {

    const response = await api.get(
        "/business-invitations/my"
    );

    return response.data;

};